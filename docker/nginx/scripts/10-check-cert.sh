#!/bin/bash

set -eu

DOMAIN="mapa-bizaru.cz"
CERT_DIR="/etc/letsencrypt/live/$DOMAIN"
FULLCHAIN="$CERT_DIR/fullchain.pem"
PRIVKEY="$CERT_DIR/privkey.pem"

if [ ! -s "$FULLCHAIN" ] || [ ! -s "$PRIVKEY" ]; then
    echo "Chybí certifikát od certbota pro $DOMAIN v $CERT_DIR" >&2
    exit 1
fi

echo "OK: Certifikáty pro $DOMAIN nalezeny."