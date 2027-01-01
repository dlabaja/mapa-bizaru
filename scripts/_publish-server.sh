#!/bin/bash

set -euo pipefail

echo "Spouštím příkazy na SSH"

IMG_DIR="/srv/mapa-bizaru/docker-images"
COMPOSE_FILE="/srv/mapa-bizaru/docker-compose.yaml"

docker load -i "${IMG_DIR}/mb-next.tar"
docker load -i "${IMG_DIR}/mb-nginx.tar"

docker compose -f "${COMPOSE_FILE}" down --remove-orphans
docker compose -f "${COMPOSE_FILE}" up -d --no-build