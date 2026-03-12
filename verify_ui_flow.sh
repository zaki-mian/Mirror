#!/bin/bash

# 1. Register User A
echo "Registering User A..."
TOKEN_A=$(curl -s -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"user_a_ui_$(date +%s)@mirror.com\", \"password\":\"password123\", \"firstName\":\"UserAUI\"}" | sed -n 's/.*"token":"\([^"]*\)".*/\1/p')

# 2. Register User B
echo "Registering User B..."
RESP_B=$(curl -s -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"user_b_ui_$(date +%s)@mirror.com\", \"password\":\"password123\", \"firstName\":\"UserBUI\"}")
ID_B=$(echo $RESP_B | sed -n 's/.*"id":"\([^"]*\)".*/\1/p')

if [ -z "$TOKEN_A" ]; then
  echo "Failed to get Token for User A"
  exit 1
fi

if [ -z "$ID_B" ]; then
  echo "Failed to get ID for User B"
  echo "Response: $RESP_B"
  exit 1
fi

# 3. List Users
echo "Listing Users..."
curl -s -H "Authorization: Bearer $TOKEN_A" http://localhost:4000/users > users_list.json
if grep -q "UserBUI" users_list.json; then
  echo "User B found in list."
else
  echo "User B NOT found in list."
  cat users_list.json
  exit 1
fi

# 4. Vouch A -> B
echo "Vouching A -> B..."
VOUCH_RESP=$(curl -s -X POST http://localhost:4000/vouch \
  -H "Authorization: Bearer $TOKEN_A" \
  -H "Content-Type: application/json" \
  -d "{\"voucheeId\":\"$ID_B\", \"weight\":90, \"context\":\"UI Flow Verification\"}")

echo "Vouch Response: $VOUCH_RESP"

if echo "$VOUCH_RESP" | grep -q "\"id\""; then
  echo "Vouch SUCCESS"
else
  echo "Vouch FAILED"
  exit 1
fi
