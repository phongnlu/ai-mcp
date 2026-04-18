#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# deploy-web.sh — Build the Docker image and deploy to Google Cloud Run
#
# Usage:
#   bash infra/deploy-web.sh
#
# Prerequisites:
#   - gcloud CLI authenticated: gcloud auth login
#   - Docker running
#   - GCP_PROJECT_ID env var set (or configured below)
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

# ── Configuration ─────────────────────────────────────────────────────────────
GCP_PROJECT_ID="${GCP_PROJECT_ID:-$(gcloud config get-value project 2>/dev/null)}"
GCP_REGION="${GCP_REGION:-us-west1}"
SERVICE_NAME="${SERVICE_NAME:-ai-mcp-web}"
IMAGE_NAME="gcr.io/${GCP_PROJECT_ID}/${SERVICE_NAME}"
TAG="${TAG:-$(git rev-parse --short HEAD 2>/dev/null || echo "latest")}"

if [[ -z "${GCP_PROJECT_ID}" ]]; then
  echo "ERROR: GCP_PROJECT_ID is not set. Run: export GCP_PROJECT_ID=your-project-id"
  exit 1
fi

echo "──────────────────────────────────────────────"
echo "  Project : ${GCP_PROJECT_ID}"
echo "  Region  : ${GCP_REGION}"
echo "  Service : ${SERVICE_NAME}"
echo "  Image   : ${IMAGE_NAME}:${TAG}"
echo "──────────────────────────────────────────────"

# ── Step 1: Configure Docker auth for GCR ─────────────────────────────────────
echo "[1/4] Configuring Docker for GCR..."
gcloud auth configure-docker --quiet

# ── Step 2: Build Docker image ─────────────────────────────────────────────────
echo "[2/4] Building Docker image..."
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

docker build \
  -f "${REPO_ROOT}/apps/web/Dockerfile" \
  -t "${IMAGE_NAME}:${TAG}" \
  -t "${IMAGE_NAME}:latest" \
  "${REPO_ROOT}"

# ── Step 3: Push image to GCR ─────────────────────────────────────────────────
echo "[3/4] Pushing image to GCR..."
docker push "${IMAGE_NAME}:${TAG}"
docker push "${IMAGE_NAME}:latest"

# ── Step 4: Deploy to Cloud Run ───────────────────────────────────────────────
echo "[4/4] Deploying to Cloud Run..."
gcloud run deploy "${SERVICE_NAME}" \
  --image "${IMAGE_NAME}:latest" \
  --platform managed \
  --region "${GCP_REGION}" \
  --allow-unauthenticated \
  --port 8080 \
  --memory 512Mi \
  --cpu 1 \
  --min-instances 0 \
  --max-instances 10 \
  --set-secrets="GOOGLE_CLIENT_ID=GOOGLE_CLIENT_ID:latest" \
  --set-secrets="GOOGLE_CLIENT_SECRET=GOOGLE_CLIENT_SECRET:latest" \
  --set-secrets="NEXTAUTH_SECRET=NEXTAUTH_SECRET:latest" \
  --set-secrets="MONGODB_URI=MONGODB_URI:latest" \
  --set-secrets="AWS_ACCESS_KEY_ID=AWS_ACCESS_KEY_ID:latest" \
  --set-secrets="AWS_SECRET_ACCESS_KEY=AWS_SECRET_ACCESS_KEY:latest" \
  --set-secrets="API_KEY=API_KEY:latest" \
  --set-env-vars="NODE_ENV=production" \
  --quiet

SERVICE_URL=$(gcloud run services describe "${SERVICE_NAME}" \
  --region "${GCP_REGION}" \
  --format "value(status.url)")

echo ""
echo "✓ Deploy complete!"
echo "  Service URL: ${SERVICE_URL}"
