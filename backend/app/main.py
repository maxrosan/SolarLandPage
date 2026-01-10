from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from contextlib import asynccontextmanager
from pathlib import Path
import os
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

# Routes API
app.include_router(public.router, prefix="/public", tags=["Public"])
app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(admin.router, prefix="/admin", tags=["Admin"])


@app.get("/health")
def health():
    return {"status": "ok"}


# Servir arquivos estáticos do frontend (se existirem)
STATIC_DIR = Path(__file__).parent.parent / "static"
if STATIC_DIR.exists():
    # Montar arquivos estáticos (JS, CSS, imagens, etc)
    app.mount("/assets", StaticFiles(directory=STATIC_DIR / "assets"), name="assets")

    # Servir outros arquivos estáticos da pasta public
    for item in STATIC_DIR.iterdir():
        if item.is_file() and item.suffix in ['.png', '.jpg', '.jpeg', '.svg', '.ico', '.txt', '.json']:
            @app.get(f"/{item.name}")
            async def serve_public_file(filename: str = item.name):
                return FileResponse(STATIC_DIR / filename)

    # Servir index.html para todas as rotas não-API (SPA routing)
    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        # Se for uma rota de API, deixar passar (já tratado pelos routers)
        if full_path.startswith(("public/", "auth/", "admin/", "docs", "redoc", "openapi.json", "health")):
            return {"error": "Not found"}

        # Servir index.html para rotas do frontend
        index_file = STATIC_DIR / "index.html"
        if index_file.exists():
            return FileResponse(index_file)

        return {"error": "Frontend not built"}
else:
    # Fallback quando não há frontend buildado
    @app.get("/")
    def root():
        return {
            "message": "Solar Landing Page API",
            "docs": "/docs",
            "version": "1.0.0",
            "note": "Frontend not available. Build frontend and place in /static directory."
        }
