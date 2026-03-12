#!/bin/bash

# 1. Register User A (Voucher)
echo "Registering User A..."
TOKEN_A=$(curl -s -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"user_a_$(date +%s)@mirror.com\", \"password\":\"password123\", \"firstName\":\"UserA\"}" | sed -n 's/.*"token":"\([^"]*\)".*/\1/p')

# 2. Register User B (Vouchee)
echo "Registering User B..."
# Capture ID as well
RESP_B=$(curl -s -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"user_b_$(date +%s)@mirror.com\", \"password\":\"password123\", \"firstName\":\"UserB\"}")
TOKEN_B=$(echo $RESP_B | sed -n 's/.*"token":"\([^"]*\)".*/\1/p')
ID_B=$(echo $RESP_B | sed -n 's/.*"id":"\([^"]*\)".*/\1/p')

echo "User A Token: $TOKEN_A"
echo "User B ID: $ID_B"

# 3. User A vouches for User B
echo "Vouching A -> B..."
curl -s -X POST http://localhost:4000/vouch \
  -H "Authorization: Bearer $TOKEN_A" \
  -H "Content-Type: application/json" \
  -d "{\"voucheeId\":\"$ID_B\", \"weight\":85, \"context\":\"Close Colleague\"}"

echo ""
echo "Vouch submitted. Check API logs for graph update."
