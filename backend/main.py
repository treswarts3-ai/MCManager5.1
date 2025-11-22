from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import routers
from api.routes_dashboard import router as dashboard_router
from api.routes_servers import router as servers_router
app = FastAPI(title="MCManager 5.0 API", version="5.0")
app.include_router(servers_router, prefix="/servers", tags=["servers"])
# CORS (allows Electron + React to talk to backend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
def root():
    return {"message": "MCManager 5 Backend Running"}

# Register routers
app.include_router(dashboard_router, prefix="/dashboard", tags=["dashboard"])
