#!/bin/sh
set -eu

cd "$(dirname "$0")"

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker fehlt. Bitte Docker Desktop starten und das Skript erneut ausführen." >&2
  exit 1
fi

if ! docker info >/dev/null 2>&1; then
  echo "Der Docker-Dienst antwortet nicht. Bitte Docker Desktop starten." >&2
  exit 1
fi

echo "SoulMap wird gestoppt …"
docker compose down --remove-orphans

echo "SoulMap ist gestoppt. Die Datenbank bleibt im Volume db_data erhalten."
