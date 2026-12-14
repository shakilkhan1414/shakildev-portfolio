#!/usr/bin/env bash
# Integration test for public/contact.php using PHP's built-in server. Run: bash tests/php/contact_test.sh
set -u
cd "$(dirname "$0")/../.."
PORT=8099
LOG="$(mktemp -d)/mail.log"
RL_DIR="$(mktemp -d)"
CONTACT_DRY_RUN="$LOG" CONTACT_RL_DIR="$RL_DIR" php -S 127.0.0.1:$PORT -t public >/dev/null 2>&1 &
PID=$!
trap 'kill $PID 2>/dev/null' EXIT
for _ in $(seq 1 30); do curl -s -o /dev/null "http://127.0.0.1:$PORT/contact.php" && break; sleep 0.2; done

fail=0
check() { # name expected actual
  if [ "$2" = "$3" ]; then echo "ok   $1"; else echo "FAIL $1 (expected $2, got $3)"; fail=1; fi
}
post() { curl -s -o /dev/null -w '%{http_code}' -X POST -H 'Content-Type: application/json' --data "$1" "http://127.0.0.1:$PORT/contact.php"; }

valid='{"name":"Ada","email":"ada@example.com","message":"Hello there, a role for you.","hp_field":""}'
check "valid -> 200" 200 "$(post "$valid")"
check "valid message was logged" 1 "$(grep -c '^Email: ada@example.com' "$LOG" 2>/dev/null || echo 0)"
check "bad email -> 422" 422 "$(post '{"name":"Ada","email":"nope","message":"Hello there, a role for you.","hp_field":""}')"
long=$(head -c 5001 /dev/zero | tr '\0' 'a')
check "message > 5000 -> 422" 422 "$(post "{\"name\":\"Ada\",\"email\":\"ada@example.com\",\"message\":\"$long\",\"company\":\"\"}")"
check "header injection in name -> 422" 422 "$(post '{"name":"Ada\r\nBcc: x@y.z","email":"ada@example.com","message":"Hello there, a role for you.","hp_field":""}')"
check "honeypot -> 200" 200 "$(post '{"name":"Bot","email":"bot@example.com","message":"Buy cheap things now!!","hp_field":"Spam Inc"}')"
check "honeypot not logged" 0 "$(grep -c 'bot@example.com' "$LOG" 2>/dev/null || true)"
check "GET -> 405" 405 "$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:$PORT/contact.php")"
check "foreign Origin -> 403" 403 "$(curl -s -o /dev/null -w '%{http_code}' -X POST -H 'Origin: https://evil.example' -H 'Content-Type: application/json' --data "$valid" "http://127.0.0.1:$PORT/contact.php")"
# 1 valid + 1 invalid + ... already used; rate limit counts accepted sends per IP: send until the 6th accepted attempt
post "$valid" >/dev/null; post "$valid" >/dev/null; post "$valid" >/dev/null; post "$valid" >/dev/null
check "6th send within 10 min -> 429" 429 "$(post "$valid")"
exit $fail
