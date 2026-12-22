#!/usr/bin/env bash
set -euo pipefail

# Build and deploy
APP_NAME="hiyori"
for env in staging production; do
  if [[ -f ".env.${env}" ]]; then
    echo "Deploying ${APP_NAME} to $env"
    npm run build -- --mode "$env" | tee "build-${env}.log"
  else
    echo "missing .env.${env}" >&2
    exit 1
  fi
done
