#!/bin/bash
# Optional: sends one Telegram message from your /new-build bot. Prints SENT or NOT-SENT.
# Usage: bash telegram-ping.sh "message"      (bash telegram-ping.sh --setup finds your chat ID and sends a test)
# Reads TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID from ~/.new-build/keys.env. Never prints them.
ENV="$HOME/.new-build/keys.env"
[ -f "$ENV" ] && set -a && . "$ENV" && set +a
[ -z "$TELEGRAM_BOT_TOKEN" ] && { echo "NOT-SENT: no bot key in $ENV"; exit 1; }
API="https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}"
if [ -z "$TELEGRAM_CHAT_ID" ]; then
  ID=$(curl -sf "$API/getUpdates" | /usr/bin/python3 -c 'import sys,json
r=json.load(sys.stdin).get("result",[])
ids=[u["message"]["chat"]["id"] for u in r if "message" in u]
print(ids[-1] if ids else "")' 2>/dev/null)
  [ -z "$ID" ] && { echo "NOT-SENT: send your bot any message in Telegram first"; exit 1; }
  if grep -q '^TELEGRAM_CHAT_ID=' "$ENV"; then
    sed -i '' "s/^TELEGRAM_CHAT_ID=.*/TELEGRAM_CHAT_ID=$ID/" "$ENV"
  else
    echo "TELEGRAM_CHAT_ID=$ID" >> "$ENV"
  fi
  TELEGRAM_CHAT_ID=$ID
fi
[ "$1" = "--setup" ] && set -- "Connected. /new-build will only message you when a build needs you."
[ -z "$1" ] && { echo "NOT-SENT: empty message"; exit 1; }
if curl -sf -X POST "$API/sendMessage" --data-urlencode "chat_id=$TELEGRAM_CHAT_ID" \
  --data-urlencode "text=[new-build] $1" >/dev/null; then echo "SENT"; else echo "NOT-SENT: Telegram refused the message"; exit 1; fi
