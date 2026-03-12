from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer
from typing import List, Dict, Optional
import numpy as np
from textstat import flesch_reading_ease, lexical_diversity
import redis
import json
import os
import hashlib

app = FastAPI(title="Mirror ML Engine (Production)")

# Load pre-trained transformer model
# Using lazy loading or immediate? Spec implies immediate.
try:
    model = SentenceTransformer('sentence-transformers/all-MiniLM-L6-v2')
    print("NLP Model Loaded: all-MiniLM-L6-v2")
except Exception as e:
    print(f"Failed to load model: {e}")
    model = None

# Redis for caching
redis_host = os.getenv('REDIS_HOST', 'redis')
redis_port = int(os.getenv('REDIS_PORT', 6379))
redis_client = redis.Redis(
    host=redis_host,
    port=redis_port,
    db=0,
    decode_responses=True
)

class TextAnalysisRequest(BaseModel):
    text: str
    answer_id: str # Changed to str to match UUIDs in my DB

class TextAnalysisResponse(BaseModel):
    answer_id: str
    semantic_embedding: List[float]
    complexity_score: float
    flesch_score: float
    lexical_diversity: float
    sentiment_score: float

class ConsistencyRequest(BaseModel):
    answer_ids: List[str]
    embeddings: List[List[float]]

class ConsistencyResponse(BaseModel):
    consistency_score: float
    variance: float
    outlier_indices: List[int]

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "model": "all-MiniLM-L6-v2" if model else "not_loaded",
        "redis": redis_client.ping() if redis_client else "disconnected"
    }

def calculate_complexity(text: str) -> float:
    """
    Calculate text complexity (authenticity marker)
    Real humans write with natural complexity
    """
    if not text: return 0.0
    words = text.split()
    sentences = text.split('.')
    
    # Average word length
    avg_word_len = np.mean([len(w) for w in words]) if words else 0
    
    # Sentence length variance (natural = varied)
    sent_lens = [len(s.split()) for s in sentences if s.strip()]
    sent_variance = np.var(sent_lens) if len(sent_lens) > 1 else 0
    
    # Unique word ratio
    unique_ratio = len(set(words)) / len(words) if words else 0
    
    # Combine metrics (normalized 0-1)
    complexity = (
        (avg_word_len / 10) * 0.3 +
        (min(sent_variance / 50, 1)) * 0.4 +
        unique_ratio * 0.3
    )
    
    return float(min(complexity, 1.0))

def calculate_sentiment(text: str) -> float:
    """Calculate sentiment (-1 to 1)"""
    try:
        from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer
        analyzer = SentimentIntensityAnalyzer()
        scores = analyzer.polarity_scores(text)
        return scores['compound']
    except ImportError:
        return 0.0

@app.post("/analyze-text", response_model=TextAnalysisResponse)
async def analyze_text(request: TextAnalysisRequest):
    """
    Analyze text for authenticity markers using real NLP
    """
    if not model:
        raise HTTPException(503, "Model not loaded")

    # Check cache first
    cache_key = f"analysis:{request.answer_id}"
    cached = redis_client.get(cache_key)
    if cached:
        return json.loads(cached)
    
    text = request.text.strip()
    
    # Generate semantic embedding (384 dimensions)
    embedding = model.encode(text).tolist()
    
    # Calculate complexity metrics
    try:
        flesch = float(flesch_reading_ease(text))
        lex_div = float(lexical_diversity(text))
    except:
        flesch = 50.0  # Fallback
        lex_div = 0.5
    
    # Complexity score (0-1)
    complexity = calculate_complexity(text)
    
    # Sentiment
    sentiment = calculate_sentiment(text)
    
    result = {
        "answer_id": request.answer_id,
        "semantic_embedding": embedding,
        "complexity_score": complexity,
        "flesch_score": flesch,
        "lexical_diversity": lex_div,
        "sentiment_score": sentiment
    }
    
    # Cache for 24 hours
    try:
        redis_client.setex(
            cache_key,
            86400,
            json.dumps(result)
        )
    except Exception as e:
        print(f"Redis Cache Error: {e}")
    
    return result

def cosine_similarity(a: np.ndarray, b: np.ndarray) -> float:
    """Calculate cosine similarity between two vectors"""
    norm_a = np.linalg.norm(a)
    norm_b = np.linalg.norm(b)
    if norm_a == 0 or norm_b == 0:
        return 0.0
    return float(np.dot(a, b) / (norm_a * norm_b))

def detect_outliers(embeddings: np.ndarray, threshold: float = 0.3) -> List[int]:
    """
    Detect outlier embeddings (inconsistent answers)
    """
    outliers = []
    n = len(embeddings)
    if n < 2: return []

    for i in range(n):
        # Calculate similarity to all other embeddings
        sims = [
            cosine_similarity(embeddings[i], embeddings[j])
            for j in range(n) if i != j
        ]
        
        avg_sim = np.mean(sims) if sims else 0
        
        # If very different from others = outlier
        if avg_sim < threshold:
            outliers.append(i)
    
    return outliers

@app.post("/calculate-consistency", response_model=ConsistencyResponse)
async def calculate_consistency(request: ConsistencyRequest):
    """
    Calculate semantic consistency across multiple answers
    """
    if len(request.embeddings) < 2:
        return {
            "consistency_score": 1.0,
            "variance": 0.0,
            "outlier_indices": []
        }
    
    embeddings = np.array(request.embeddings)
    
    # Calculate pairwise cosine similarities
    similarities = []
    for i in range(len(embeddings)):
        for j in range(i + 1, len(embeddings)):
            sim = cosine_similarity(embeddings[i], embeddings[j])
            similarities.append(sim)
    
    # Average similarity = consistency
    avg_similarity = float(np.mean(similarities)) if similarities else 1.0
    variance = float(np.var(similarities)) if similarities else 0.0
    
    # Detect outliers
    outliers = detect_outliers(embeddings)
    
    return {
        "consistency_score": avg_similarity,
        "variance": variance,
        "outlier_indices": outliers
    }

# Backward compatibility / Other Spec Endpoints if needed
# The spec didn't mention /nlp/match specifically in the python code block,
# but it mentioned "Matching Service" in the architecture relying on "Cosine similarity".
# That is likely implemented in Node.js (MatchingEngine.ts in spec).
# So we don't strictly need /nlp/match here if Node does the math.
# However, Node isn't great at heavy vector math.
# But the spec's MatchingEngine.ts shows strict TS implementation of Cosine Similarity.
# So we are good.

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
