"""
Script para importar cidades do CSV de irradiação solar para o banco de dados.
"""
import csv
from sqlmodel import Session, select
from app.db.session import engine
from app.models.city import City


def import_cities_from_csv():
    """Importa cidades do CSV para o banco de dados."""
    csv_path = "../global_horizontal_means_sedes-munic.csv"
    
    with Session(engine) as session:
        # Verificar se já existem cidades
        stmt = select(City)
        existing_count = len(session.exec(stmt).all())
        
        if existing_count > 0:
            print(f"⚠️  Já existem {existing_count} cidades no banco.")
            response = input("Deseja limpar e reimportar? (s/n): ")
            if response.lower() != 's':
                print("Importação cancelada.")
                return
            
            # Limpar tabela
            session.exec(select(City)).all()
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
                    if cities_added % 100 == 0:
                        session.commit()
                        print(f"  ✓ {cities_added} cidades importadas...")
                
                # Commit final
                session.commit()
                print(f"\n✅ Importação concluída!")
                print(f"   Total: {cities_added} cidades brasileiras")
                
        except FileNotFoundError:
            print(f"❌ Arquivo não encontrado: {csv_path}")
            print("   Certifique-se de que o CSV está na raiz do projeto")
        except Exception as e:
            print(f"❌ Erro ao importar: {e}")
            session.rollback()


if __name__ == "__main__":
    print("🌞 Importador de Cidades - Solar Landing Page\n")
    import_cities_from_csv()
