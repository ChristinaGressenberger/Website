#!/usr/bin/env bash
# Manual deploy from the local Mac. The image is built and pushed by GitHub Actions
# (.github/workflows/docker.yml) to ghcr.io; this applies the manifest and rolls out the latest image.
set -euo pipefail
cd "$(dirname "$0")/.."

CTX=fanscouts-prod
NS=gressenberger

kubectl --context "$CTX" apply -f deploy/k8s.yaml
# imagePullPolicy is Always, so a restart pulls the freshly pushed :latest
kubectl --context "$CTX" -n "$NS" rollout restart deployment/gressenberger-web
kubectl --context "$CTX" -n "$NS" rollout status deployment/gressenberger-web
