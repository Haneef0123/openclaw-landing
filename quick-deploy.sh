#!/bin/bash
# Quick deploy script
# Usage: ./quick-deploy.sh "commit message"

set -e

PROJECT_ROOT="/home/ubuntu/.openclaw/workspace/openclaw-landing"
CREDENTIALS_FILE="/home/ubuntu/.openclaw/credentials/deployment.env"

if [ -f "$CREDENTIALS_FILE" ]; then
    export $(grep -v '^#' "$CREDENTIALS_FILE" | xargs)
fi

cd "$PROJECT_ROOT"

MESSAGE="${1:-"Update landing page"}"

echo "📦 Building and deploying..."
npm install
npm run build

echo "🚀 Deploying to production..."
vercel --token="$VERCEL_TOKEN" --prod

echo "✅ Done!"
