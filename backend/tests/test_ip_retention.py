from datetime import datetime, timedelta

from fastapi.testclient import TestClient
from sqlmodel import Session, select

from src.chat_model import set_chat_halt
from src.db import get_engine
from src.main import app
from src.models_events import EventType, LlmStatus, UsageEvent
from src.privacy_ip import anonymize_old_ips, ip_hash_for, shorten_ip
from src.purge import run_purge
from src.token_limit import TOKEN_LIMIT
from tests.conftest import TEST_ADMIN_PASSWORD

client = TestClient(app)

_SECRET = "test-ip-secret"
_NOW = datetime(2026, 11, 27, 12, 0, 0)
_IPV4 = "203.0.113.57"
_IPV6 = "2001:db8:85a3:1234:5678:8a2e:370:7334"


def _clear_events() -> None:
    with Session(get_engine()) as session:
        for event in session.exec(select(UsageEvent)).all():
            session.delete(event)
        session.commit()


def test_shorten_ip_zeroes_the_last_octet_and_keeps_a_48() -> None:
    assert shorten_ip(_IPV4) == "203.0.113.0"
    assert shorten_ip(_IPV6) == "2001:db8:85a3::"
    assert shorten_ip("testclient") == "testclient"


def test_anonymize_keeps_the_row_exactly_on_the_cutoff(monkeypatch) -> None:
    monkeypatch.setenv("IP_HASH_SECRET", _SECRET)
    monkeypatch.setenv("IP_RAW_RETENTION_DAYS", "14")
    _clear_events()
    cutoff = _NOW - timedelta(days=14)
    with Session(get_engine()) as session:
        session.add(
            UsageEvent(
                event_type=EventType.result_view,
                occurred_at=cutoff,
                ip_address=_IPV4,
                country_code="DE",
                os_language="de-DE",
            )
        )
        session.add(
            UsageEvent(
                event_type=EventType.result_view,
                occurred_at=cutoff - timedelta(seconds=1),
                ip_address=_IPV6,
                country_code="ES",
                os_language="es-ES",
            )
        )
        session.commit()
        changed = anonymize_old_ips(session, _NOW)
        kept = session.exec(select(UsageEvent).where(UsageEvent.ip_address == _IPV4)).one()
        shortened = session.exec(select(UsageEvent).where(UsageEvent.country_code == "ES")).one()
    assert changed == 1
    assert kept.ip_address == _IPV4
    assert kept.ip_hash is None
    assert kept.os_language == "de-DE"
    assert shortened.ip_address == "2001:db8:85a3::"
    assert shortened.ip_hash == ip_hash_for(_IPV6)
    assert shortened.country_code == "ES"
    assert shortened.os_language == "es-ES"
    with Session(get_engine()) as session:
        again = anonymize_old_ips(session, _NOW)
        row = session.exec(select(UsageEvent).where(UsageEvent.country_code == "ES")).one()
    assert again == 0
    assert row.ip_hash == shortened.ip_hash
    _clear_events()


def test_token_limit_still_applies_after_the_ip_is_shortened(monkeypatch) -> None:
    monkeypatch.setenv("IP_HASH_SECRET", _SECRET)
    monkeypatch.setenv("IP_RAW_RETENTION_DAYS", "14")
    monkeypatch.setattr("src.main.client_ip", lambda _request: _IPV4)

    async def fail_llm(**_kwargs: object) -> None:
        raise AssertionError("model should not be called")

    monkeypatch.setattr("src.chat.complete_llm", fail_llm)
    _clear_events()
    moment = datetime.utcnow().replace(microsecond=0)
    with Session(get_engine()) as session:
        set_chat_halt(session, False)
        session.add(
            UsageEvent(
                event_type=EventType.result_view,
                occurred_at=moment - timedelta(days=20),
                ip_address=_IPV4,
                ip_hash=ip_hash_for(_IPV4),
                country_code="DE",
                os_language="de-DE",
                llm_input_tokens=TOKEN_LIMIT,
                llm_output_tokens=0,
                llm_status=LlmStatus.success,
            )
        )
        session.commit()
    deleted = run_purge(moment)
    assert deleted == 0
    with Session(get_engine()) as session:
        event = session.exec(select(UsageEvent)).one()
    assert event.ip_address == "203.0.113.0"
    assert event.ip_hash == ip_hash_for(_IPV4)
    assert event.country_code == "DE"
    assert event.os_language == "de-DE"
    login = client.post("/admin/login", json={"username": "aku", "password": TEST_ADMIN_PASSWORD})
    assert login.status_code == 200
    raw = client.get("/admin/stats", params={"raw": True})
    stored = raw.json()["events"][0]
    assert stored["ip_address"] == "203.0.113.0"
    response = client.post(
        "/chat",
        json={"messages": [{"role": "user", "content": "Noch eine Frage"}], "language": "de"},
    )
    assert response.status_code == 429
    assert response.json()["error"]["code"] == "TOKEN_LIMIT"
    _clear_events()


def test_anonymize_skips_when_the_secret_is_missing(monkeypatch) -> None:
    monkeypatch.delenv("IP_HASH_SECRET", raising=False)
    _clear_events()
    with Session(get_engine()) as session:
        session.add(
            UsageEvent(
                event_type=EventType.result_view,
                occurred_at=_NOW - timedelta(days=30),
                ip_address=_IPV4,
                country_code="DE",
            )
        )
        session.commit()
        changed = anonymize_old_ips(session, _NOW)
        event = session.exec(select(UsageEvent)).one()
    assert changed == 0
    assert event.ip_address == _IPV4
    _clear_events()
