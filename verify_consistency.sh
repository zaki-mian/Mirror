#!/bin/bash

echo "Registering Consistency User..."
TOKEN=$(curl -s -X POST http://localhost:4000/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"consistency_$(date +%s)@mirror.com\", \"password\":\"password123\", \"firstName\":\"Consist\"}" | sed -n 's/.*"token":"\([^"]*\)".*/\1/p')

if [ -z "$TOKEN" ]; then
    echo "Failed to get Token"
    exit 1
fi

echo "Created User. Token: $TOKEN"

# Get a question (assuming one exists)
QID=$(curl -s -H "Authorization: Bearer $TOKEN" http://localhost:4000/questions | sed -n 's/.*"id":"\([^"]*\)".*/\1/p' | head -n 1)

if [ -z "$QID" ]; then
    echo "No questions found. Creating one..."
    CREATE_RESP=$(curl -s -X POST http://localhost:4000/questions \
        -H "Authorization: Bearer $TOKEN" \
        -H "Content-Type: application/json" \
        -d "{\"text\":\"Test Q\", \"order\":1}")
    QID=$(echo $CREATE_RESP | sed -n 's/.*"id":"\([^"]*\)".*/\1/p')
fi

echo "Question ID: $QID"

submit_answer() {
    TEXT=$1
    echo "Submitting: $TEXT"
    curl -s -X POST http://localhost:4000/questions/$QID/answer \
      -H "Authorization: Bearer $TOKEN" \
      -H "Content-Type: application/json" \
      -d "{\"questionId\":\"$QID\", \"selectedOption\":\"Yes\", \"explanation\":\"$TEXT\", \"responseTimeSeconds\": 20}" > /dev/null
    sleep 1 # Wait for async processing if needed (though we awaited it in controller)
}

get_score() {
    curl -s -H "Authorization: Bearer $TOKEN" http://localhost:4000/auth/me | sed -n 's/.*"authenticityScore":\([^,]*\).*/\1/p'
}

# 1. Consistent Flow
submit_answer "I always tell the truth because honesty is key."
echo "Score 1: $(get_score)"

submit_answer "Lying is bad. I prefer to be open."
echo "Score 2: $(get_score)"

submit_answer "Truthfulness builds trust in relationships."
SCORE_HIGH=$(get_score)
echo "Score 3 (Consistent): $SCORE_HIGH"

# 2. Contradiction / Inconsistency
echo "Submitting Inconsistency (Unrelated topic)..."
submit_answer "The weather is really nice today and I like pizza."
SCORE_LOW=$(get_score)
echo "Score 4 (Inconsistent): $SCORE_LOW"

# Compare
if (( $(echo "$SCORE_LOW < $SCORE_HIGH" | bc -l) )); then
    echo "SUCCESS: Score dropped after contradiction ($SCORE_HIGH -> $SCORE_LOW)"
else
    echo "FAILURE: Score did not drop ($SCORE_HIGH -> $SCORE_LOW)"
fi
