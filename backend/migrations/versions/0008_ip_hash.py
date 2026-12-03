"""add ip_hash to usage_events

Revision ID: 0008
Revises: 0007
Create Date: 2026-11-27

"""

from typing import Sequence, Union

import sqlalchemy as sa
from alembic import op

revision: str = "0008"
down_revision: Union[str, None] = "0007"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column("usage_events", sa.Column("ip_hash", sa.String(length=64), nullable=True))
    op.create_index("ix_usage_events_ip_hash", "usage_events", ["ip_hash"])


def downgrade() -> None:
    op.drop_index("ix_usage_events_ip_hash", table_name="usage_events")
    op.drop_column("usage_events", "ip_hash")
