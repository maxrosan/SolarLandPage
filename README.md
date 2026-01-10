# ☀️ Solar Landing Page

Landing page completa para geração de leads de energia solar com simulação técnica avançada e painel administrativo.

## 🎯 Objetivo

Sistema multi-step que:
1. Captura consumo e localização do prospect (microcompromisso)
2. Calcula dimensionamento técnico real (kWp, módulos, inversores)
3. Mostra economia mês a mês com banco de créditos
4. Captura lead qualificado
5. Integra com WhatsApp
6. Fornece painel admin para gestão

## 🚀 Tecnologias

### Backend
- Python 3.10+
- FastAPI
- SQLModel (ORM)
- SQLite3
- JWT Authentication
- Bcrypt

### Frontend
- Vite
- React 18
- TailwindCSS
- React Router
- Recharts
- jsPDF

## 📁 Estrutura do Projeto

```
SolarLandPage/
├── backend/              # API FastAPI
│   ├── app/
│   │   ├── main.py
│   │   ├── core/         # Config + Security
│   │   ├── db/           # Database
│   │   ├── models/       # SQLModel models
│   │   ├── schemas/      # Pydantic schemas
│   │   ├── services/     # Business logic
│   │   └── api/          # Routes
│   ├── requirements.txt
│   └── README.md
│
└── frontend/             # React App
    ├── src/
    │   ├── api/          # API clients
    │   ├── pages/        # Landing + Admin
    │   ├── components/   # UI components
    │   └── utils/        # Helpers
    ├── package.json
    └── README.md
```

## 🔧 Instalação e Execução

### Opção A: Docker (Recomendado) 🐳

```bash
# Build e run com um comando
docker build -t solar-app . && docker run -p 8000:8000 -e SECRET_KEY="seu-secret-key-aqui" solar-app

# Ou use o script de teste
./test-docker.sh
```

Acesse: http://localhost:8000

**Para deploy em produção (EasyPanel, Railway, etc)**, veja [DEPLOY.md](./DEPLOY.md)

### Opção B: Desenvolvimento Local

#### Pré-requisitos

- Python 3.10+
- Node.js 18+
- npm ou yarn

#### 1️⃣ Backend

```bash
cd backend

# Criar ambiente virtual
python -m venv venv

# Ativar (Linux/Mac)
source venv/bin/activate

# Ativar (Windows)
venv\Scripts\activate

# Instalar dependências
pip install -r requirements.txt

# Copiar .env.example
cp .env.example .env

# Editar .env e configurar SECRET_KEY (mínimo 32 caracteres)

# Executar
uvicorn app.main:app --reload
```

**Backend estará em**: http://localhost:8000
- Docs: http://localhost:8000/docs

### 2️⃣ Frontend

```bash
cd frontend

# Instalar dependências
npm install

# Copiar .env.example
cp .env.example .env

# Editar .env e configurar VITE_API_URL (padrão: http://localhost:8000)

# Executar
npm run dev
```

**Frontend estará em**: http://localhost:5173

## 🔑 Credenciais Padrão

⚠️ **Altere em produção!**

- **Usuário**: admin
- **Senha**: admin123

Acesse: http://localhost:5173/admin/login

## 📊 Funcionalidades

### Landing Page Multi-step

#### Etapa 1 (Microcompromisso)
- ✅ Seleção de cidade (busca)
- ✅ Consumo mensal (kWh)
- ✅ Barra de progresso
- ✅ Mobile-first

#### Etapa 2 (Valor + Lead)
- ✅ Cards com resultados:
  - Usina recomendada (kWp)
  - Economia mensal e anual
  - Payback com faixa ±10%
- ✅ Gráfico mês a mês:
  - Geração, consumo, créditos, compra da rede
  - Evolução do banco de créditos
- ✅ Tabela de equipamentos:
  - Módulos fotovoltaicos
  - Inversores (seleção automática)
  - Itens complementares
- ✅ Premissas transparentes
- ✅ Captura de lead:
  - Nome + WhatsApp
  - Checkbox LGPD
  - CTA: "Receber proposta no WhatsApp"
  - Download PDF
- ✅ Persistência em localStorage

### Painel Administrativo

- ✅ **Leads**: Gestão completa com filtros e status
- ✅ **Configurações**: Tarifa, PR, simultaneidade, etc.
- ✅ **Módulo**: Alterar modelo/potência
- ✅ **Inversores**: CRUD completo
- ✅ **Cidades**: CRUD com HSP mensal

## 🧮 Lógica de Simulação

### Dimensionamento

```
kWp = consumo_mensal / (hsp_avg * 30 * pr)
```

### Geração Mensal

```
generation[mês] = kwp * monthly_hsp[mês] * dias[mês] * pr
```

### Banco de Créditos (mês a mês)

1. **Autoconsumo instantâneo**: 50% do consumo (simultaneidade)
2. **Exportação**: Excedente vira crédito
3. **Recuperação**: Créditos cobrem consumo não simultâneo
4. **Compensação**: Créditos usados custam 20% da tarifa (editável)
5. **Compra da rede**: Diferença não coberta por créditos

### Seleção de Inversores

Algoritmo otimizado que:
- Minimiza número de inversores
- Garante AC total entre 85% e 130% do kWp
- Escolhe melhor combinação de 1-3 inversores

### Payback

```
payback = custo_total / economia_anual
faixa = payback ± 10%
```

## 🗄️ Dados Iniciais (Seeds)

O sistema inicia com:

- ✅ 10 cidades (RN + Brasil)
- ✅ 3 inversores Solplanet (3kW, 5kW, 8kW)
- ✅ 1 módulo DAH Solar 620W
- ✅ Configurações padrão:
  - Tarifa: R$ 1,00/kWh
  - Compensada: 20%
  - PR: 0.80
  - Simultaneidade: 50%
  - Custo: R$ 4.500/kWp

## 🔄 Substituir por Dados Reais

### Cidades

Use o painel admin ou script Python:

```python
from app.db.session import get_session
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

### Equipamentos

Use o painel admin para adicionar inversores e módulos reais.

## 📈 Melhorias Futuras

- [ ] Integração com API de irradiação (INPE, SolarGIS)
- [ ] Webhook para CRM externo
- [ ] Notificações email/SMS
- [ ] Análise de sombreamento
- [ ] Múltiplos perfis de consumo (residencial, comercial, rural)
- [ ] Simulação de financiamento
- [ ] Comparação de cenários
- [ ] Dashboard analítico para admin
- [ ] Exportação de dados (CSV/Excel)
- [ ] API pública para parceiros

## 🔒 Segurança em Produção

- [ ] Altere SECRET_KEY do backend
- [ ] Altere senha do admin
- [ ] Use PostgreSQL/MySQL (não SQLite)
- [ ] Configure CORS específico
- [ ] Use HTTPS (Let's Encrypt + Nginx/Caddy)
- [ ] Implemente rate limiting
- [ ] Configure logs adequados
- [ ] Use variáveis de ambiente seguras
- [ ] Implemente backup automático
- [ ] Configure firewall

## 📝 Licença

Proprietário

## 🤝 Suporte

Para dúvidas ou suporte, consulte os READMEs individuais:
- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)

---

**Desenvolvido com foco em CRO, UX e precisão técnica.**