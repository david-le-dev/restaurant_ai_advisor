from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.menu_routes import router as menu_router
from app.routes.ai_routes import router as ai_router
from app.routes.history_routes import router as history_router

app = FastAPI(title="Restaurant AI Agent API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(menu_router)
app.include_router(ai_router)
app.include_router(history_router)


@app.get("/")
def root():
    return {"message": "Restaurant AI Agent Backend is running"}