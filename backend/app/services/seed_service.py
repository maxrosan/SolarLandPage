from sqlmodel import Session, select
from ..models.user import User
from ..models.city import City
from ..models.inverter import Inverter
from ..models.module import Module
from ..models.app_config import AppConfig
from ..core.security import get_password_hash
import sys
from pathlib import Path

# Adicionar o diretório backend ao path para importar import_cities
backend_dir = Path(__file__).parent.parent.parent
sys.path.insert(0, str(backend_dir))


class SeedService:
    """Serviço para popular banco de dados com dados iniciais."""

    @staticmethod
    def seed_admin_user(session: Session):
        """Cria usuário admin padrão se não existir."""
        stmt = select(User).where(User.username == "admin")
        existing = session.exec(stmt).first()

        if not existing:
            admin = User(
                username="admin",
                hashed_password=get_password_hash("admin123"),
                is_admin=True
            )
            session.add(admin)
            session.commit()
            print("✓ Admin user created (username: admin, password: admin123)")
        else:
            print("✓ Admin user already exists")

    @staticmethod
    def seed_cities(session: Session):
        """Verifica se existem cidades e tenta importar do CSV se necessário."""
        stmt = select(City)
        existing = session.exec(stmt).first()

        if not existing:
            print("⚠️  No cities found. Attempting to import from CSV...")
            try:
                from import_cities import import_cities_from_csv
                # Tentar importar do CSV
                success = import_cities_from_csv()
                if not success:
                    print("⚠️  CSV import failed. Database will have no cities.")
                    print("   Run 'python import_cities.py' manually to import cities.")
            except Exception as e:
                print(f"⚠️  Could not import cities from CSV: {e}")
                print("   Run 'python import_cities.py' manually to import cities.")
        else:
            count = len(session.exec(stmt).all())
            print(f"✓ {count} cities exist in database")

    @staticmethod
    def seed_inverters(session: Session):
        """Cria inversores iniciais se não existirem."""
        stmt = select(Inverter)
        existing = session.exec(stmt).first()

        if not existing:
            inverters = [
                Inverter(brand="Solplanet", model="ASW 3K-LT-G2", ac_power_kw=3.0, active=True),
                Inverter(brand="Solplanet", model="ASW 5K-LT-G2", ac_power_kw=5.0, active=True),
                Inverter(brand="Solplanet", model="ASW 8K-LT-G2", ac_power_kw=8.0, active=True),
            ]

            for inverter in inverters:
                session.add(inverter)

            session.commit()
            print(f"✓ {len(inverters)} inverters created")
        else:
            print("✓ Inverters already exist")

    @staticmethod
    def seed_module(session: Session):
        """Cria módulo padrão se não existir."""
        stmt = select(Module)
        existing = session.exec(stmt).first()

        if not existing:
            module = Module(
                brand="DAH Solar",
                model="DHT-60X10-620W",
                power_w=620,
                active=True
            )
            session.add(module)
            session.commit()
            print("✓ Module created (DAH Solar 620W)")
        else:
            print("✓ Module already exists")

    @staticmethod
    def seed_app_config(session: Session):
        """Cria configuração inicial se não existir."""
        stmt = select(AppConfig)
        existing = session.exec(stmt).first()

        if not existing:
            config = AppConfig(
                tariff=1.0,
                compensated_factor=0.2,
                pr=0.80,
                estimated_cost_per_kwp=4500.0,
                simultaneity=0.5
            )
            session.add(config)
            session.commit()
            print("✓ App config created")
        else:
            print("✓ App config already exists")

    @classmethod
    def seed_all(cls, session: Session):
        """Executa todos os seeds."""
        print("\n🌱 Seeding database...")
        cls.seed_admin_user(session)
        cls.seed_cities(session)
        cls.seed_inverters(session)
        cls.seed_module(session)
        cls.seed_app_config(session)
        print("✅ Database seeded successfully!\n")
