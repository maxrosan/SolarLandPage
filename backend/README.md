# Solar Landing Page - Backend

API completa para simulação de sistemas fotovoltaicos e gestão de leads.

## Tecnologias

- **FastAPI** - Framework web moderno e rápido
- **SQLModel** - ORM baseado em Pydantic e SQLAlchemy
- **SQLite** - Banco de dados (pode ser substituído por PostgreSQL/MySQL)
- **JWT** - Autenticação via tokens
- **Bcrypt** - Hash de senhas

## Estrutura

```
backend/
├── app/
│   ├── main.py              # Aplicação FastAPI
│   ├── core/                # Configurações e segurança
│   ├── db/                  # Sessão e inicialização do banco
│   ├── models/              # Modelos SQLModel
│   ├── schemas/             # Schemas Pydantic para validação
│   ├── services/            # Lógica de negócio
│   └── api/
│       ├── deps.py          # Dependências (auth)
│       └── routes/          # Endpoints organizados
├── requirements.txt
└── .env.example
```

## Instalação

### 1. Criar ambiente virtual

```bash
cd backend
python -m venv venv

# Linux/Mac
source venv/bin/activate

# Windows
venv\Scripts\activate
```

### 2. Instalar dependências

```bash
pip install -r requirements.txt
```

### 3. Configurar variáveis de ambiente

```bash
cp .env.example .env
# Edite .env e configure SECRET_KEY (mínimo 32 caracteres)
```

### 4. Executar aplicação

```bash
uvicorn app.main:app --reload
```

A API estará disponível em: http://localhost:8000

- **Documentação interativa**: http://localhost:8000/docs
- **Documentação alternativa**: http://localhost:8000/redoc

## Credenciais Padrão

⚠️ **IMPORTANTE**: Altere estas credenciais em produção!

- **Usuário**: admin
- **Senha**: admin123

## Seeds Iniciais

O banco é populado automaticamente no primeiro startup com:

- ✅ Usuário admin
- ✅ 10 cidades (RN + outras regiões)
- ✅ 3 inversores Solplanet (3kW, 5kW, 8kW)
- ✅ 1 módulo DAH Solar 620W
- ✅ Configurações padrão (tarifa, PR, simultaneidade, etc.)

## Endpoints Principais

### Públicos (sem autenticação)

- `GET /public/cities` - Listar cidades
- `POST /public/simulate` - Executar simulação
- `POST /public/leads` - Criar lead

### Autenticação

- `POST /auth/login` - Login (retorna JWT)
- `GET /auth/me` - Dados do usuário atual

### Admin (requer autenticação + role admin)

- `GET /admin/leads` - Listar leads
- `PATCH /admin/leads/{id}` - Atualizar lead
- `GET/PUT /admin/config` - Configurações
- `GET/PUT /admin/module` - Módulo fotovoltaico
- CRUD `/admin/inverters` - Inversores
- CRUD `/admin/cities` - Cidades

## Lógica de Simulação

A simulação implementa:

1. **Dimensionamento**: kWp = consumo_mensal / (hsp_avg * 30 * pr)
2. **Geração mensal**: generation[i] = kwp * monthly_hsp[i] * dias[i] * pr
3. **Banco de créditos**: Simulação mês a mês com:
   - Autoconsumo instantâneo (simultaneidade 50%)
   - Exportação de excedente para créditos
   - Recuperação de créditos em meses de baixa geração
   - Energia compensada custa 20% da tarifa (configurável)
4. **Seleção de inversores**: Algoritmo que minimiza quantidade e excedente
5. **Payback**: custo_total / economia_anual (com faixa ±10%)

## Substituir Dados Mock por Reais

### Cidades

Adicione cidades reais via:

1. **Admin Panel** (interface web)
2. **Script Python**:

```python
from app.db.session import get_session, engine
from app.models.city import City

with next(get_session()) as session:
    city = City(
        name="Sua Cidade",
        state="UF",
        hsp_annual_avg=5.5,
        monthly_hsp=[5.2, 5.4, 5.3, 5.5, 5.6, 5.7, 5.8, 5.9, 5.8, 5.6, 5.3, 5.1]
    )
    session.add(city)
    session.commit()
```

3. **Importação CSV**: Crie um script em `app/services/import_cities.py`

### Inversores e Módulos

Use o painel admin para adicionar/editar equipamentos reais.

## Desenvolvimento

- Banco SQLite: `app.db` (criado automaticamente)
- Logs: stdout (FastAPI)
- Hot reload: habilitado com `--reload`

## Produção

Recomendações:

1. Use PostgreSQL ou MySQL
2. Configure SECRET_KEY forte (32+ caracteres)
3. Altere credenciais admin
4. Use HTTPS (proxy reverso: nginx/caddy)
5. Configure CORS específico (não `*`)
6. Use variáveis de ambiente seguras
7. Implemente rate limiting
8. Configure logging adequado
9. Use uvicorn com workers: `uvicorn app.main:app --workers 4 --host 0.0.0.0 --port 8000`

## Licença

Proprietário
