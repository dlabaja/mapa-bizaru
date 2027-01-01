#!/bin/bash

# -e          = error on exit (příkaz spadne = ukonči skript)
# -u          = nounset (nedefinovaný proměnný zabijou skript)
# -o pipefail = vypíše exit kód posledního failed příkazu, ne posledního v řadě
#               a | b(fail) | c -> exit kód pro b
set -euo pipefail

# nastaví workdir na adresář skriptu (ne místa odkud se spouští)
cd "$(dirname "$0")"

source ../.env.development

# ------

mkdir -p ../docker/out

# image build podle compose
docker compose -f ../docker/docker-compose.yaml --progress plain build

# image export do docker/out
docker save -o ../docker/out/mb-next.tar mb-next && docker save -o ../docker/out/mb-nginx.tar mb-nginx

scp -r "../docker/docker-compose.yaml" "${SERVER_SSH_ADDRESS}:/srv/mapa-bizaru/docker-compose.yaml"
scp -r "../docker/out/*" "${SERVER_SSH_ADDRESS}:/srv/mapa-bizaru/docker-images"
{ cat ./_publish-server.sh; } | ssh -T "${SSH_OPTS[@]}" "${SERVER_SSH_ADDRESS}" 'bash -s'
