from typing import List
from pydantic import BaseModel


class RecommendedItem(BaseModel):
    name: str
    reason: str


class AvoidItem(BaseModel):
    name: str
    reason: str


class RecommendationResponse(BaseModel):
    parsed_preferences: dict
    recommended_items: List[RecommendedItem]
    avoid_items: List[AvoidItem]