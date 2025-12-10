#!/usr/bin/env bash
set -euo pipefail

STATUS="${1:-}"
if [ -z "$STATUS" ]; then
  echo "deploy-slack-alert: missing status argument (Success|Failed)"
  exit 0
fi

BRANCH="${AWS_BRANCH:-unknown}"
COMMIT="${AWS_COMMIT_ID:-unknown}"
APP_NAME="${APP_NAME:-Haven Dapp}"
WEBHOOK="${SLACK_DEPLOY_WEBHOOK:-}"

should_notify=false
if [ "$STATUS" = "Success" ] && [ "$BRANCH" = "release" ]; then
  should_notify=true
elif [ "$STATUS" = "Failed" ]; then
  if [ "$BRANCH" = "release" ] || [ "$BRANCH" = "main" ]; then
    should_notify=true
  fi
fi

if [ "$should_notify" != "true" ]; then
  echo "deploy-slack-alert: skipping notification for branch $BRANCH with status $STATUS"
  exit 0
fi

if [ -z "$WEBHOOK" ]; then
  echo 'deploy-slack-alert: SLACK_DEPLOY_WEBHOOK not set; skipping Slack alert'
  exit 0
fi

if [ "$STATUS" = "Success" ]; then
  DISPLAY_STATUS="🚀 $APP_NAME deployment SUCCESS"
else
  DISPLAY_STATUS="❌ $APP_NAME deployment FAILED"
fi

payload=$(printf '{"text":"App Name: %s\nEnvironment/Branch: %s\nStatus: %s\nCommit: %s"}' "$APP_NAME" "$BRANCH" "$DISPLAY_STATUS" "$COMMIT")

curl -X POST -H 'Content-type: application/json' --data "$payload" "$WEBHOOK" || echo 'deploy-slack-alert: Slack deployment alert failed'

