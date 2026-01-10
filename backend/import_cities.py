"""
Script para importar cidades do CSV de irradiação solar para o banco de dados.
Versão automática para Docker/Produção.
"""
import csv
import os
from pathlib import Path
from sqlmodel import Session, select
from app.db.session import engine
from app.models.city import City


def import_cities_from_csv(csv_path=None, force=False):
    """
    Importa cidades do CSV para o banco de dados.

    Args:
        csv_path: Caminho para o CSV (se None, procura automaticamente)
        force: Se True, limpa e reimporta mesmo se já existirem cidades
    """
    # Procurar CSV em locais possíveis
    if csv_path is None:
        possible_paths = [
            "/app/global_horizontal_means_sedes-munic.csv",  # Docker
            "../global_horizontal_means_sedes-munic.csv",  # Local backend/
            "./global_horizontal_means_sedes-munic.csv",  # Raiz
            Path(__file__).parent.parent / "global_horizontal_means_sedes-munic.csv",
        ]

        for path in possible_paths:
            if isinstance(path, Path):
                path = str(path)
            if os.path.exists(path):
                csv_path = path
                break

    if csv_path is None or not os.path.exists(csv_path):
        print(f"⚠️  CSV de cidades não encontrado. Usando cidades padrão do seed.")
        return False

    with Session(engine) as session:
        # Verificar se já existem cidades
        stmt = select(City)
        existing_count = len(session.exec(stmt).all())

        if existing_count > 10 and not force:  # Se já tem mais que as 10 do seed
            print(f"✓ Já existem {existing_count} cidades no banco (import anterior)")
            return True

        if existing_count > 0:
            print(f"⚠️  Encontradas {existing_count} cidades (seed padrão)")
            print("📥 Limpando e importando todas as cidades brasileiras...")
            # Limpar tabela
            for city in session.exec(select(City)).all():
                session.delete(city)
            session.commit()
            print("✓ Tabela de cidades limpa")

        # Ler e importar CSV
        print(f"\n📖 Lendo CSV: {csv_path}")
        cities_added = 0

        try:
            with open(csv_path, 'r', encoding='utf-8') as file:
                csv_reader = csv.DictReader(file, delimiter=';')

                for row in csv_reader:
                    # Converter irradiação de Wh/m²/dia para kWh/m²/dia (HSP)
                    annual_hsp = float(row['ANNUAL']) / 1000

                    monthly_hsp = [
                        float(row['JAN']) / 1000,
                        float(row['FEB']) / 1000,
                        float(row['MAR']) / 1000,
                        float(row['APR']) / 1000,
                        float(row['MAY']) / 1000,
                        float(row['JUN']) / 1000,
                        float(row['JUL']) / 1000,
                        float(row['AUG']) / 1000,
                        float(row['SEP']) / 1000,
                        float(row['OCT']) / 1000,
                        float(row['NOV']) / 1000,
                        float(row['DEC']) / 1000,
                    ]

                    city = City(
                        name=row['NAME'],
                        state=row['STATE'],
                        hsp_annual_avg=round(annual_hsp, 2),
                        monthly_hsp=[round(hsp, 2) for hsp in monthly_hsp]
                    )

                    session.add(city)
                    cities_added += 1

                    # Commit em lotes de 100
                    if cities_added % 500 == 0:
                        session.commit()
                        print(f"  ✓ {cities_added} cidades importadas...")

                # Commit final
                session.commit()
                print(f"\n✅ Importação concluída!")
                print(f"   Total: {cities_added} cidades brasileiras importadas")
                return True

        except FileNotFoundError:
            print(f"❌ Arquivo não encontrado: {csv_path}")
            return False
        except Exception as e:
            print(f"❌ Erro ao importar: {e}")
            session.rollback()
            return False


if __name__ == "__main__":
    print("🌞 Importador de Cidades - Solar Landing Page\n")
    import_cities_from_csv()
