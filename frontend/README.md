# Solar Landing Page - Frontend

Interface moderna e responsiva para simulação de energia solar e gestão administrativa.

## Tecnologias

- **Vite** - Build tool rápido
- **React 18** - Framework UI
- **TailwindCSS** - Framework CSS utility-first
- **React Router** - Navegação
- **Recharts** - Gráficos interativos
- **jsPDF** - Geração de PDF

## Estrutura

```
frontend/
├── src/
│   ├── api/                 # Clients HTTP
│   ├── pages/               # Páginas principais
│   │   ├── Landing.jsx      # Landing page multi-step
│   │   ├── AdminLogin.jsx   # Login administrativo
│   │   └── AdminDashboard.jsx # Painel admin
│   ├── components/          # Componentes reutilizáveis
│   │   ├── Stepper.jsx
│   │   ├── Step1Form.jsx
│   │   ├── Step2Results.jsx
│   │   ├── ResultsCards.jsx
│   │   ├── MonthlyChart.jsx
│   │   ├── EquipmentTable.jsx
│   │   ├── LeadCapture.jsx
│   │   └── Admin/           # Componentes admin
│   ├── utils/               # Funções auxiliares
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── tailwind.config.js
```

## Instalação

### 1. Instalar dependências

```bash
cd frontend
npm install
```

### 2. Configurar variáveis de ambiente

```bash
cp .env.example .env
# Edite .env e configure VITE_API_URL (padrão: http://localhost:8000)
```

### 3. Executar em desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em: http://localhost:5173

## Build para Produção

```bash
npm run build
```

Os arquivos otimizados estarão em `dist/`

## Preview da Build

```bash
npm run preview
```

## Funcionalidades

### Landing Page (Multi-step)

#### Etapa 1 - Captura Inicial
- Seleção de cidade com busca
- Input de consumo mensal (kWh)
- Barra de progresso
- Design mobile-first

#### Etapa 2 - Resultados + Lead
- **Cards de resultados**:
  - Usina recomendada (kWp)
  - Economia estimada (R$/mês e R$/ano)
  - Payback estimado (anos com faixa ±10%)

- **Gráfico interativo** (Recharts):
  - Geração mensal
  - Consumo mensal
  - Créditos usados
  - Compra da rede
  - Evolução do banco de créditos

- **Tabela de equipamentos**:
  - Módulos fotovoltaicos
  - Inversores selecionados
  - Estruturas, cabos, proteções (placeholders)

- **Premissas da simulação** (expansível):
  - Tarifa, PR, simultaneidade, etc.
  - Explicação do banco de créditos

- **Captura de lead**:
  - Nome, WhatsApp
  - Checkbox LGPD obrigatório
  - CTA principal: "Receber proposta no WhatsApp"
  - CTA secundário: "Baixar PDF da simulação"

- **WhatsApp integration**:
  - Mensagem pré-formatada com detalhes da simulação
  - Abre em nova aba

- **Persistência**:
  - Dados salvos no localStorage
  - Não perde informações ao recarregar

### Painel Administrativo

Acesso: `/admin/login`

**Credenciais padrão**:
- Usuário: admin
- Senha: admin123

#### Abas disponíveis:

1. **Leads**
   - Listar todos os leads
   - Filtros: todos / contactados / não contactados
   - Visualizar dados da simulação
   - Alterar status (contactado/não contactado)
   - Adicionar notas

2. **Configurações**
   - Tarifa de energia (R$/kWh)
   - Fator de energia compensada (%)
   - Performance Ratio (PR)
   - Custo estimado por kWp
   - Simultaneidade

3. **Módulo**
   - Visualizar módulo ativo
   - Atualizar marca/modelo/potência

4. **Inversores**
   - CRUD completo
   - Ativar/desativar inversores

5. **Cidades**
   - CRUD completo
   - Editar HSP mensal (12 valores)
   - HSP médio anual

## Customização

### Cores (Tailwind)

As cores principais estão em `tailwind.config.js`:

```js
solar: {
  50: '#fef9ee',
  500: '#f29021',  // Cor principal
  600: '#e37417',  // Hover
  // ...
}
```

### API URL

Configure em `.env`:

```
VITE_API_URL=https://sua-api.com
```

### Branding

- Logo: Edite o header em `src/pages/Landing.jsx`
- Favicon: Substitua `/public/vite.svg`
- Título: Edite `index.html`

## Mobile-First

A aplicação é totalmente responsiva:

- Grid adaptativo (1 coluna mobile, 3 desktop)
- Gráficos responsivos (ResponsiveContainer)
- Formulários otimizados para toque
- Tabelas com scroll horizontal

## Performance

- **Code splitting**: Rotas carregadas sob demanda
- **Tree shaking**: Código não utilizado removido
- **CSS purge**: TailwindCSS remove classes não usadas
- **Build otimizado**: Vite gera bundles eficientes

## Deploy

### Vercel / Netlify

1. Conecte o repositório
2. Configure build:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Configure variável de ambiente: `VITE_API_URL`

### Servidor próprio (nginx)

```bash
npm run build
# Copie dist/ para /var/www/html/
```

Configuração nginx:

```nginx
server {
    listen 80;
    server_name seu-dominio.com;
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## Troubleshooting

### Erro de CORS

Verifique se o backend tem o frontend na lista de CORS permitidos.

### API não responde

1. Verifique se o backend está rodando
2. Confira `VITE_API_URL` no `.env`
3. Verifique console do navegador para erros

### Build falha

1. Limpe cache: `rm -rf node_modules && npm install`
2. Verifique versão do Node (recomendado: 18+)

## Licença

Proprietário
