from sqlmodel import Session, select
from ..models.user import User
from ..models.city import City
from ..models.inverter import Inverter
from ..models.module import Module
from ..models.app_config import AppConfig
from ..core.security import get_password_hash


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
        """Cria cidades iniciais se não existirem."""
        stmt = select(City)
        existing = session.exec(stmt).first()

        if not existing:
            cities = [
                # Rio Grande do Norte
                City(
                    name="Natal",
                    state="RN",
                    hsp_annual_avg=5.5,
                    monthly_hsp=[5.2, 5.4, 5.3, 5.5, 5.6, 5.7, 5.8, 5.9, 5.8, 5.6, 5.3, 5.1]
                ),
                City(
                    name="Mossoró",
                    state="RN",
                    hsp_annual_avg=5.6,
                    monthly_hsp=[5.3, 5.5, 5.4, 5.6, 5.7, 5.8, 5.9, 6.0, 5.9, 5.7, 5.4, 5.2]
                ),
                City(
                    name="Parnamirim",
                    state="RN",
                    hsp_annual_avg=5.5,
                    monthly_hsp=[5.2, 5.4, 5.3, 5.5, 5.6, 5.7, 5.8, 5.9, 5.8, 5.6, 5.3, 5.1]
                ),
                # Outras regiões
                City(
                    name="São Paulo",
                    state="SP",
                    hsp_annual_avg=4.5,
                    monthly_hsp=[4.8, 5.0, 4.7, 4.5, 4.2, 4.0, 4.1, 4.3, 4.4, 4.6, 4.8, 4.9]
                ),
                City(
                    name="Rio de Janeiro",
                    state="RJ",
                    hsp_annual_avg=4.7,
                    monthly_hsp=[5.0, 5.2, 4.9, 4.7, 4.4, 4.2, 4.3, 4.5, 4.6, 4.8, 5.0, 5.1]
                ),
                City(
                    name="Belo Horizonte",
                    state="MG",
                    hsp_annual_avg=5.0,
                    monthly_hsp=[5.3, 5.5, 5.2, 5.0, 4.7, 4.5, 4.6, 4.8, 4.9, 5.1, 5.3, 5.4]
                ),
                City(
                    name="Brasília",
                    state="DF",
                    hsp_annual_avg=5.3,
                    monthly_hsp=[5.0, 5.2, 5.4, 5.5, 5.6, 5.7, 5.8, 5.9, 5.5, 5.2, 5.0, 4.8]
                ),
                City(
                    name="Salvador",
                    state="BA",
                    hsp_annual_avg=5.2,
                    monthly_hsp=[5.0, 5.2, 5.1, 5.3, 5.4, 5.5, 5.6, 5.7, 5.5, 5.3, 5.1, 4.9]
                ),
                City(
                    name="Fortaleza",
                    state="CE",
                    hsp_annual_avg=5.4,
                    monthly_hsp=[5.1, 5.3, 5.2, 5.4, 5.5, 5.6, 5.7, 5.8, 5.7, 5.5, 5.3, 5.0]
                ),
                City(
                    name="Recife",
                    state="PE",
                    hsp_annual_avg=5.3,
                    monthly_hsp=[5.0, 5.2, 5.1, 5.3, 5.4, 5.5, 5.6, 5.7, 5.6, 5.4, 5.2, 4.9]
                ),
            ]

            for city in cities:
                session.add(city)

            session.commit()
            print(f"✓ {len(cities)} cities created")
        else:
            print("✓ Cities already exist")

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
