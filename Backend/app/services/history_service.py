from app.core.database import history_collection


class HistoryService:
    def format_history(self, item: dict) -> dict:
        return {
            "id": str(item["_id"]),
            "query": item.get("query", ""),
            "parsed_preferences": item.get("parsed_preferences", {}),
            "recommended_items": item.get("recommended_items", []),
            "avoid_items": item.get("avoid_items", []),
        }

    def create_history(self, query: str, parsed_preferences: dict, recommended_items: list, avoid_items: list):
        payload = {
            "query": query,
            "parsed_preferences": parsed_preferences,
            "recommended_items": recommended_items,
            "avoid_items": avoid_items,
        }
        result = history_collection.insert_one(payload)
        saved = history_collection.find_one({"_id": result.inserted_id})
        return self.format_history(saved)

    def get_all_histories(self):
        histories = list(history_collection.find().sort("_id", -1))
        return [self.format_history(item) for item in histories]


history_service = HistoryService()