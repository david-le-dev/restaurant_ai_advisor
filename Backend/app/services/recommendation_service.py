from app.services.gemini_service import gemini_service
from app.services.menu_service import menu_service
from app.utils.allergen_checker import item_contains_any


class RecommendationService:
    def get_block_reason(self, item: dict, parsed_preferences: dict) -> str | None:
        dislikes = parsed_preferences.get("dislikes", [])
        allergies = parsed_preferences.get("allergies", [])
        diet = [d.lower() for d in parsed_preferences.get("diet", [])]
        avoid_ingredients = parsed_preferences.get("avoid_ingredients", [])

        item_name = item.get("name", "")
        ingredients = item.get("ingredients", [])
        allergens = item.get("allergens", [])
        is_vegetarian = item.get("is_vegetarian", False)

        if item_contains_any(allergens + ingredients, allergies):
            return "Contains allergy-related ingredient"

        if item_contains_any(ingredients, avoid_ingredients):
            return "Contains ingredient the customer wants to avoid"

        if item_contains_any(ingredients + [item_name], dislikes):
            return "Contains food the customer dislikes"

        if "vegetarian" in diet and not is_vegetarian:
            return "Not suitable for vegetarian diet"

        if "vegan" in diet and (
            not is_vegetarian or item_contains_any(ingredients + allergens, ["egg", "milk", "cheese", "butter", "cream", "yogurt", "honey"])
        ):
            return "Not suitable for vegan diet"

        return None

    def validate_ai_recommendation(self, ai_result: dict, menu_items: list[dict]) -> dict:
        parsed_preferences = ai_result.get("parsed_preferences", {})
        recommended_items = []
        avoid_items = []
        seen_recommended = set()
        seen_avoid = set()

        menu_by_name = {
            item.get("name", "").strip().lower(): item
            for item in menu_items
            if item.get("name")
        }

        for candidate in ai_result.get("recommended_items", []):
            item_name = str(candidate.get("name", "")).strip()
            if not item_name:
                continue

            item = menu_by_name.get(item_name.lower())
            if not item:
                continue

            block_reason = self.get_block_reason(item, parsed_preferences)
            normalized_name = item["name"].lower()

            if block_reason:
                if normalized_name not in seen_avoid:
                    avoid_items.append({
                        "name": item["name"],
                        "reason": block_reason
                    })
                    seen_avoid.add(normalized_name)
                continue

            if normalized_name not in seen_recommended:
                recommended_items.append({
                    "name": item["name"],
                    "reason": candidate.get("reason", "Matches the customer's request")
                })
                seen_recommended.add(normalized_name)

        for candidate in ai_result.get("avoid_items", []):
            item_name = str(candidate.get("name", "")).strip()
            if not item_name:
                continue

            item = menu_by_name.get(item_name.lower())
            if not item:
                continue

            normalized_name = item["name"].lower()
            if normalized_name in seen_avoid or normalized_name in seen_recommended:
                continue

            block_reason = self.get_block_reason(item, parsed_preferences) or candidate.get(
                "reason",
                "Not a good match for the customer's request"
            )
            avoid_items.append({
                "name": item["name"],
                "reason": block_reason
            })
            seen_avoid.add(normalized_name)

        return {
            "parsed_preferences": parsed_preferences,
            "recommended_items": recommended_items,
            "avoid_items": avoid_items
        }

    def get_recommendation(self, query: str) -> dict:
        menu_items = menu_service.get_all_menus()
        ai_result = gemini_service.generate_recommendation(query, menu_items)
        validated_result = self.validate_ai_recommendation(ai_result, menu_items)

        return validated_result


recommendation_service = RecommendationService()
