from fastapi import APIRouter
from app.services.history_service import history_service

router = APIRouter(prefix="/api/history", tags=["History"])


@router.get("/")
def get_histories():
    return history_service.get_all_histories()