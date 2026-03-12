#!/bin/bash

# 1. Register User Principal ("Values: Honesty")
echo "Registering User Principal..."
TOKEN_P=$(curl -s -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"principal_$(date +%s)@mirror.com\", \"password\":\"password123\", \"firstName\":\"Principal\"}" | sed -n 's/.*"token":"\([^"]*\)".*/\1/p')

# 2. Register User Match ("Values: Truth") - Should match high
echo "Registering User Match..."
RESP_M=$(curl -s -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"match_$(date +%s)@mirror.com\", \"password\":\"password123\", \"firstName\":\"Match\"}")
TOKEN_M=$(echo $RESP_M | sed -n 's/.*"token":"\([^"]*\)".*/\1/p')

echo "Token P: $TOKEN_P"
if [ -z "$TOKEN_P" ]; then
    echo "Failed to get Token P"
    exit 1
fi

# 3. Register User Dissimilar ("Values: Stealing") - Should match low
echo "Registering User Dissimilar..."
RESP_D=$(curl -s -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"dissimilar_$(date +%s)@mirror.com\", \"password\":\"password123\", \"firstName\":\"Dissimilar\"}")
TOKEN_D=$(echo $RESP_D | sed -n 's/.*"token":"\([^"]*\)".*/\1/p')

# Get Question ID
echo "Fetching Questions..."
QUESTIONS_JSON=$(curl -s -H "Authorization: Bearer $TOKEN_P" http://localhost:4000/questions)

# Check if we got a list
QID=$(echo $QUESTIONS_JSON | sed -n 's/.*"id":"\([^"]*\)".*/\1/p' | head -n 1)

if [ -z "$QID" ]; then
    echo "No questions found. Creating one..."
    # Create Question
    CREATE_RESP=$(curl -s -X POST http://localhost:4000/questions \
        -H "Authorization: Bearer $TOKEN_P" \
        -H "Content-Type: application/json" \
        -d "{\"text\":\"What do you value most?\", \"order\":1}")
    QID=$(echo $CREATE_RESP | sed -n 's/.*"id":"\([^"]*\)".*/\1/p')
    echo "Created Question ID: $QID"
else
    echo "Using existing Question ID: $QID"
fi

# 4. Answers
# Principal: "I value honesty..."
echo "Submitting Answers..."
curl -s -X POST http://localhost:4000/questions/$QID/answer \
  -H "Authorization: Bearer $TOKEN_P" \
  -H "Content-Type: application/json" \
  -d "{\"questionId\":\"$QID\", \"selectedOption\":\"Yes\", \"explanation\":\"I value honesty above all else in life. Truth is the foundation of character.\"}"

# Match: "Truth is important..."
curl -s -X POST http://localhost:4000/questions/$QID/answer \
  -H "Authorization: Bearer $TOKEN_M" \
  -H "Content-Type: application/json" \
  -d "{\"questionId\":\"$QID\", \"selectedOption\":\"Yes\", \"explanation\":\"Truth is the most important thing to me. Lies destroy relationships.\"}"

# Dissimilar: "I lie..."
curl -s -X POST http://localhost:4000/questions/$QID/answer \
  -H "Authorization: Bearer $TOKEN_D" \
  -H "Content-Type: application/json" \
  -d "{\"questionId\":\"$QID\", \"selectedOption\":\"No\", \"explanation\":\"I lie to get ahead whenever I can. Scoring is all that matters.\"}"

echo ""
echo "Answers submitted. Waiting for NLP vectors..."
sleep 2

# 5. Get Matches for Principal
echo "Fetching Matches for Principal..."
MATCHES=$(curl -s -H "Authorization: Bearer $TOKEN_P" http://localhost:4000/matches)
echo $MATCHES

# Simple check: Match user should actully be in the list
if echo "$MATCHES" | grep -q "Match"; then
    echo "SUCCESS: Match found."
else
    echo "FAILURE: Match user not found in results."
    exit 1
fi
