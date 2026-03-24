from fastapi import APIRouter, HTTPException
from app.schemas.ai_schema import RecommendationRequest, ChatRequest
from app.services.recommendation_service import recommendation_service
from app.services.history_service import history_service
from app.services.gemini_service import gemini_service
from app.services.menu_service import menu_service

router = APIRouter(prefix="/api/ai", tags=["AI"])


@router.post("/recommend")
def recommend_food(data: RecommendationRequest):
    try:
        result = recommendation_service.get_recommendation(data.query)

        history_service.create_history(
            query=data.query,
            parsed_preferences=result["parsed_preferences"],
            recommended_items=result["recommended_items"],
            avoid_items=result["avoid_items"]
        )

        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/chat")
def chat_with_waiter(data: ChatRequest):
    try:
        menu_items = menu_service.get_all_menus()
        messages = [{"role": m.role, "content": m.content} for m in data.messages]
        result = gemini_service.chat_as_waiter(messages, menu_items)

        # Validate recommendations through the safety checker if AI returned them
        if result.get("has_recommendations"):
            ai_result = {
                "parsed_preferences": result.get("parsed_preferences", {}),
                "recommended_items": result.get("recommended_items", []),
                "avoid_items": result.get("avoid_items", [])
            }
            validated = recommendation_service.validate_ai_recommendation(ai_result, menu_items)
            result["parsed_preferences"] = validated["parsed_preferences"]
            result["recommended_items"] = validated["recommended_items"]
            result["avoid_items"] = validated["avoid_items"]

            history_service.create_history(
                query=messages[-1]["content"],
                parsed_preferences=validated["parsed_preferences"],
                recommended_items=validated["recommended_items"],
                avoid_items=validated["avoid_items"]
            )

        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))