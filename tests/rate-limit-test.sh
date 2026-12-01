#!/bin/bash
# Security test for SECURITY.md: calls an AI route 30 times in a row and shows when the rate limit kicks in.
# The requests are empty, so they fail the app's input check before any AI call: this test costs $0.
# Usage: bash tests/rate-limit-test.sh [app URL]   (default: the live Render app)
#        SPOOF=1 bash tests/rate-limit-test.sh [app URL]   sends a made-up X-Forwarded-For on every call,
#        like someone trying to look like a new visitor each time. It should still be blocked after 25.
# Note: afterwards, this network is blocked from the app's AI features for 10 minutes.

URL="${1:-https://taste-passport-7jya.onrender.com}"
echo "Rate limit test: 30 calls in a row to $URL/api/split"
echo "Started $(date)"
echo
[ -n "$SPOOF" ] && echo "(spoofing: a random X-Forwarded-For on every call)"
for i in $(seq 1 30); do
  extra=()
  [ -n "$SPOOF" ] && extra=(-H "X-Forwarded-For: 10.$((RANDOM % 256)).$((RANDOM % 256)).$i")
  code=$(curl -s -m 90 -o /dev/null -w "%{http_code}" -X POST -H "Content-Type: application/json" "${extra[@]}" -d '{}' "$URL/api/split")
  case "$code" in
    429) echo "Call $i: $code Too Many Requests  <-- BLOCKED by rate limit" ;;
    400) echo "Call $i: $code allowed (empty request, never reaches the AI)" ;;
    *)   echo "Call $i: $code" ;;
  esac
done
echo
echo "Finished $(date)"
