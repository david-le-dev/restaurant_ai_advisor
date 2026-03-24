from fastapi import APIRouter, HTTPException
from app.schemas.menu_schema import MenuCreate, MenuUpdate
from app.services.menu_service import menu_service

router = APIRouter(prefix="/api/menus", tags=["Menus"])


@router.get("/")
def get_all_menus():
    return menu_service.get_all_menus()


@router.get("/{menu_id}")
def get_menu_by_id(menu_id: str):
    menu = menu_service.get_menu_by_id(menu_id)
    if not menu:
        raise HTTPException(status_code=404, detail="Menu item not found")
    return menu


@router.post("/")
def create_menu(menu_data: MenuCreate):
    return menu_service.create_menu(menu_data)


@router.put("/{menu_id}")
def update_menu(menu_id: str, menu_data: MenuUpdate):
    updated = menu_service.update_menu(menu_id, menu_data)
    if not updated:
        raise HTTPException(status_code=404, detail="Menu item not found")
    return updated


@router.delete("/{menu_id}")
def delete_menu(menu_id: str):
    deleted = menu_service.delete_menu(menu_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Menu item not found")
    return {"message": "Menu item deleted successfully"}