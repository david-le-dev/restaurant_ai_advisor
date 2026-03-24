from bson import ObjectId
from app.core.database import menu_collection
from app.schemas.menu_schema import MenuCreate, MenuUpdate


class MenuService:
    def format_menu_item(self, item: dict) -> dict:
        return {
            "id": str(item["_id"]),
            "name": item.get("name", ""),
            "description": item.get("description", ""),
            "ingredients": item.get("ingredients", []),
            "allergens": item.get("allergens", []),
            "price": item.get("price", 0.0),
            "category": item.get("category", "main"),
            "is_spicy": item.get("is_spicy", False),
            "is_vegetarian": item.get("is_vegetarian", False),
        }

    def get_all_menus(self):
        menus = list(menu_collection.find())
        return [self.format_menu_item(menu) for menu in menus]

    def get_menu_by_id(self, menu_id: str):
        menu = menu_collection.find_one({"_id": ObjectId(menu_id)})
        if not menu:
            return None
        return self.format_menu_item(menu)

    def create_menu(self, menu_data: MenuCreate):
        payload = menu_data.model_dump()
        result = menu_collection.insert_one(payload)
        new_menu = menu_collection.find_one({"_id": result.inserted_id})
        return self.format_menu_item(new_menu)

    def update_menu(self, menu_id: str, menu_data: MenuUpdate):
        existing = menu_collection.find_one({"_id": ObjectId(menu_id)})
        if not existing:
            return None

        update_payload = {
            key: value
            for key, value in menu_data.model_dump().items()
            if value is not None
        }

        if update_payload:
            menu_collection.update_one(
                {"_id": ObjectId(menu_id)},
                {"$set": update_payload}
            )

        updated = menu_collection.find_one({"_id": ObjectId(menu_id)})
        return self.format_menu_item(updated)

    def delete_menu(self, menu_id: str):
        result = menu_collection.delete_one({"_id": ObjectId(menu_id)})
        return result.deleted_count > 0


menu_service = MenuService()