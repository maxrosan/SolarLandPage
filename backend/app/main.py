from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from .db.session import create_db_and_tables, get_session, engine
from .services.seed_service import SeedService
from .api.routes import public, auth, admin


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Lifecycle events: startup and shutdown."""
    # Startup
    print("\n🚀 Starting Solar Landing Page API...")
    create_db_and_tables()

    # Seed database
    with next(get_session()) as session:
        SeedService.seed_all(session)

    print("✅ API ready!\n")

    yield

    # Shutdown
    print("\n👋 Shutting down...\n")


app = FastAPI(
    title="Solar Landing Page API",
    description="API para landing page de energia solar com simulação e CRM",
    version="1.0.0",
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Em produção, especificar domínios
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(public.router, prefix="/public", tags=["Public"])
app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(admin.router, prefix="/admin", tags=["Admin"])


@app.get("/")
def root():
    return {
        "message": "Solar Landing Page API",
        "docs": "/docs",
        "version": "1.0.0"
    }


@app.get("/health")
def health():
    return {"status": "ok"}
