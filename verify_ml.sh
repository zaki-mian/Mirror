#!/bin/bash

# 1. Register
echo "Registering..."
TOKEN=$(curl -s -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"ml_test_$(date +%s)@mirror.com\", \"password\":\"password123\", \"firstName\":\"MLTest\"}" | sed -n 's/.*"token":"\([^"]*\)".*/\1/p')

echo "Token: $TOKEN"

# 2. Get Question
echo "Getting Question..."
QID=$(curl -s -X GET http://localhost:4000/questions/daily -H "Authorization: Bearer $TOKEN" | sed -n 's/.*"id":"\([^"]*\)".*/\1/p')
echo "Question ID: $QID"

# 3. Submit Authentic Answer (Long text > 20 words, good time)
echo "Submitting Authentic Answer..."
curl -s -X POST http://localhost:4000/questions/answer \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"questionId\":\"$QID\", \"selectedOption\":\"Option A\", \"explanation\":\"I honestly do not know what I would do in this situation because it is very complex and depends on the specific context of the moment.\", \"responseTimeSeconds\": 30}"
echo ""

# 4. Submit Mock Fake Answer (Fast time < 2s)
echo "Submitting Fake Answer..."
curl -s -X POST http://localhost:4000/questions/answer \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{\"questionId\":\"$QID\", \"selectedOption\":\"Option B\", \"explanation\":\"I would help.\", \"responseTimeSeconds\": 1.5}"
echo ""

# 5. Get Score
echo "Getting Authenticity Score..."
curl -s -X GET http://localhost:4000/authenticity/me -H "Authorization: Bearer $TOKEN"
echo ""
