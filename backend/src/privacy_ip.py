import hashlib
import hmac
import logging
import os
from datetime import datetime, timedelta
from ipaddress import ip_address, ip_network

from sqlmodel import Session, col, select

from .models_events import UsageEvent

logger = logging.getLogger("soulmap.privacy")

_DEFAULT_RETENTION_DAYS = 14


def ip_raw_retention_days() -> int:
    raw = os.getenv("IP_RAW_RETENTION_DAYS", str(_DEFAULT_RETENTION_DAYS)).strip()
    try:
        days = int(raw)
    except ValueError:
        return _DEFAULT_RETENTION_DAYS
    if days < 0:
        return _DEFAULT_RETENTION_DAYS
    return days


def _hash_secret() -> str:
    return os.getenv("IP_HASH_SECRET", "").strip()


def canonical_ip(raw: str) -> str:
    try:
        return str(ip_address(raw))
    except ValueError:
        return raw


def ip_hash_for(raw: str) -> str | None:
    secret = _hash_secret()
    if not secret:
        return None
    digest = hmac.new(secret.encode(), canonical_ip(raw).encode(), hashlib.sha256)
    return digest.hexdigest()


def shorten_ip(raw: str) -> str:
    """IPv4 auf das letzte Oktett 0, IPv6 auf die /48-Netzadresse. Ungültiges bleibt."""
    try:
        address = ip_address(raw)
    except ValueError:
        return raw
    if address.version == 4:
        parts = str(address).split(".")
        parts[-1] = "0"
        return ".".join(parts)
    network = ip_network(f"{address}/48", strict=False)
    return str(network.network_address)


def anonymize_old_ips(session: Session, now: datetime) -> int:
    """Kürzt IPs, die älter als IP_RAW_RETENTION_DAYS sind. Der Hash bleibt der der vollen IP."""
    if _hash_secret() == "":
        logger.warning("ip_anonymize_skipped_no_secret")
        return 0
    cutoff = now - timedelta(days=ip_raw_retention_days())
    stale = session.exec(select(UsageEvent).where(col(UsageEvent.occurred_at) < cutoff)).all()
    changed = 0
    for event in stale:
        original_hash = event.ip_hash
        original_ip = event.ip_address
        if not event.ip_hash:
            event.ip_hash = ip_hash_for(event.ip_address)
        event.ip_address = shorten_ip(event.ip_address)
        if event.ip_hash != original_hash or event.ip_address != original_ip:
            changed += 1
    session.commit()
    return changed
