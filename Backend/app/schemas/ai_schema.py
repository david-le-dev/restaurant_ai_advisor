from typing import List, Optional
from pydantic import BaseModel, Field


class RecommendationRequest(BaseModel):
    query: str = Field(..., min_length=1)
    customer_name: Optional[str] = None


class ParsedPreference(BaseModel):
    likes: List[str] = []
    dislikes: List[str] = []
    allergies: List[str] = []
    diet: List[str] = []
    avoid_ingredients: List[str] = []


class ChatMessage(BaseModel):
    role: str  # "user" or "assistant"
    content: str


class ChatRequest(BaseModel):
    messages: List[ChatMessage] = Field(..., min_length=1)