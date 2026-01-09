"""
Script para inicializar banco de dados.
Pode ser usado para recriar o banco ou popular com dados customizados.
"""
from sqlmodel import Session
from .session import engine, create_db_and_tables
from ..services.seed_service import SeedService


def init_db():
    """Inicializa banco de dados e popula com dados iniciais."""
    create_db_and_tables()

    with Session(engine) as session:
        SeedService.seed_all(session)


if __name__ == "__main__":
    print("Initializing database...")
    init_db()
    print("Done!")
