#!/usr/bin/env bash
# End-to-end test for the TMA Class 10 CBSE 2027 Paid Test Series Apps Script backend.
# Usage:  bash test_backend.sh <WEB_APP_EXEC_URL> [PASSCODE] [TEST_ID]
# Default passcode: TMA-TEST1 (fake test row, paid for T1 only), default test: T1
#
# WARNING: a successful run records ONE submission for PASSCODE+TEST_ID in the Submissions tab
# (and uploads one tiny PNG to Drive TMA_Handwritten_Copies/). Use only the fake test row.
# To re-run, delete that row from the Submissions tab first.
set -u
URL="${1:-${WEB_APP_URL:-}}"
CODE="${2:-TMA-TEST1}"
TEST="${3:-T1}"
if [ -z "$URL" ]; then echo "Usage: bash $0 <WEB_APP_EXEC_URL> [PASSCODE] [TEST_ID]"; exit 2; fi
command -v curl >/dev/null || { echo "curl missing"; exit 2; }
command -v node >/dev/null || { echo "node missing"; exit 2; }

PASS=0; FAIL=0
# 1x1 transparent PNG
PNG_B64="iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="

# POST JSON as text/plain (same as the website; avoids CORS preflight). curl -L follows the
# Apps Script 302 redirect to googleusercontent.com, which serves the JSON.
# Do not use -X POST: it forces curl to repeat POST on the redirect. --data sends the initial POST.
post() {
  curl -sS -L --max-time 90 -H "Content-Type: text/plain;charset=utf-8" --data "$1" "$URL"
}
# jget <json> <key.path>  -> prints value or empty
jget() {
  node -e 'let d;try{d=JSON.parse(process.argv[1])}catch(e){process.stdout.write("__NOT_JSON__");process.exit()}
    const v=process.argv[2].split(".").reduce((o,k)=>o==null?undefined:o[k],d);
    process.stdout.write(v===undefined?"":String(v))' "$1" "$2"
}
report() { # label expected_ok actual_json
  local label="$1" want="$2" body="$3" ok
  ok="$(jget "$body" ok)"
  if [ "$ok" = "$want" ]; then PASS=$((PASS+1)); echo "PASS  $label"; else FAIL=$((FAIL+1)); echo "FAIL  $label (expected ok=$want)"; fi
  echo "      response: $(echo "$body" | head -c 400)"
}

echo "== Backend: $URL   passcode: $CODE   test: $TEST"

echo; echo "-- 0. Health check (GET)"
H="$(curl -sS -L --max-time 60 "$URL")"
echo "      response: $(echo "$H" | head -c 300)"
if [ "$(jget "$H" ok)" != "true" ]; then
  echo "      NOTE: health check did not return ok:true JSON. If this is an HTML page, the deployment"
  echo "      may not be 'Anyone' access, or the URL is wrong. Continuing with POST tests."
fi

echo; echo "-- 1. Validate $CODE for $TEST (expect ok=true)"
R="$(post "{\"action\":\"verify\",\"passcode\":\"$CODE\",\"testId\":\"$TEST\",\"studentName\":\"TEST STUDENT (Do Not Use)\",\"phone\":\"0000000000\"}")"
report "validate $CODE" true "$R"
if [ "$(jget "$R" alreadySubmitted)" = "true" ]; then
  echo "      NOTE: $CODE already submitted $TEST earlier. Delete its row in the Submissions tab to re-test."
fi

echo; echo "-- 2. Invalid passcode (expect ok=false)"
R="$(post "{\"action\":\"verify\",\"passcode\":\"TMA-INVALID99\",\"testId\":\"$TEST\"}")"
report "invalid passcode rejected" false "$R"

echo; echo "-- 3. Submit score (expect ok=true)"
R="$(post "{\"action\":\"submit\",\"passcode\":\"$CODE\",\"testId\":\"$TEST\",\"studentName\":\"TEST STUDENT (Do Not Use)\",\"phone\":\"0000000000\",\"testTitle\":\"Backend Test (fake)\",\"score\":7,\"maxScore\":10,\"timeTakenSec\":123,\"answersJson\":\"[0,1,2]\"}")"
report "submit score saved" true "$R"

echo; echo "-- 4. Second submit, 1-attempt lock (expect ok=false)"
R="$(post "{\"action\":\"submit\",\"passcode\":\"$CODE\",\"testId\":\"$TEST\",\"studentName\":\"TEST STUDENT (Do Not Use)\",\"score\":9,\"maxScore\":10}")"
report "second submit blocked" false "$R"
R="$(post "{\"action\":\"verify\",\"passcode\":\"$CODE\",\"testId\":\"$TEST\"}")"
report "verify blocked after submit (lock)" false "$R"

echo; echo "-- 5. Upload tiny PNG handwritten copy (expect ok=true + Drive link)"
R="$(post "{\"action\":\"upload_copy\",\"passcode\":\"$CODE\",\"testId\":\"$TEST\",\"studentName\":\"TEST STUDENT (Do Not Use)\",\"phone\":\"0000000000\",\"testTitle\":\"Backend Test (fake)\",\"files\":[{\"name\":\"tma_test_copy.png\",\"mimeType\":\"image/png\",\"data\":\"$PNG_B64\"}]}")"
LINK="$(jget "$R" copyLink)"
if [ "$(jget "$R" ok)" = "true" ] && echo "$LINK" | grep -q "drive.google.com"; then
  PASS=$((PASS+1)); echo "PASS  copy uploaded, Drive link: $LINK"
else
  FAIL=$((FAIL+1)); echo "FAIL  copy upload"
fi
echo "      response: $(echo "$R" | head -c 500)"

echo; echo "== Result: $PASS passed, $FAIL failed"
echo "   Now check the Sheet: Submissions should have one row for $CODE / $TEST (Score 7) with Copy_Link filled."
[ "$FAIL" -eq 0 ]
