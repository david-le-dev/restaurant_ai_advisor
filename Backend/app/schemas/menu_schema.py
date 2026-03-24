from typing import List, Optional
from pydantic import BaseModel, Field


class MenuBase(BaseModel):
    name: str = Field(..., min_length=1)
    description: Optional[str] = ""
    ingredients: List[str] = []
    allergens: List[str] = []
    price: float = 0.0
    category: Optional[str] = "main"
    is_spicy: bool = False
    is_vegetarian: bool = False


class MenuCreate(MenuBase):
    pass


class MenuUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    ingredients: Optional[List[str]] = None
    allergens: Optional[List[str]] = None
    price: Optional[float] = None
    category: Optional[str] = None
    is_spicy: Optional[bool] = None
    is_vegetarian: Optional[bool] = None


class MenuResponse(MenuBase):
    id: str