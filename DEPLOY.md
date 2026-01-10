# 🚀 Guia de Deploy - Solar Landing Page

## 📦 Deploy no EasyPanel

### Opção 1: Deploy All-in-One (Recomendado)

Esta opção usa um único container que serve tanto o backend quanto o frontend.

#### 1. Configurar variáveis de ambiente

No EasyPanel, configure as seguintes variáveis:

```env
SECRET_KEY=seu-secret-key-super-seguro-com-pelo-menos-32-caracteres
DATABASE_URL=sqlite:///./data/app.db
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=10080
```

#### 2. Deploy

1. Conecte seu repositório GitHub ao EasyPanel
2. Selecione o branch `main` ou `claude/fullstack-react-fastapi-GtiG2`
3. O EasyPanel detectará automaticamente o `Dockerfile` na raiz
4. Configure a porta: `8000`
5. Ative volumes persistentes para `/app/data` (importante para o SQLite!)
6. Clique em "Deploy"

**🌎 Dados de Cidades:**
O container já inclui o CSV com **5.570 municípios brasileiros** e seus dados reais de irradiação solar. Na primeira execução, o sistema importará automaticamente todas as cidades para o banco de dados. Isso pode levar alguns segundos no primeiro startup.

#### 3. Configurar domínio

- Configure seu domínio no EasyPanel
- O sistema estará disponível em: `https://seu-dominio.com`
- A API estará em: `https://seu-dominio.com/docs`

### Opção 2: Deploy Separado (Backend + Frontend)

Se preferir separar os serviços:

#### Backend

1. Crie um novo app no EasyPanel
2. Use o `Dockerfile` em `/backend/Dockerfile`
3. Configure as variáveis de ambiente
4. Porta: `8000`
5. Volume: `/app/data`

#### Frontend

1. Crie outro app no EasyPanel
2. Use o `Dockerfile` em `/frontend/Dockerfile`
3. Configure variável: `VITE_API_URL=https://seu-backend.com`
4. Porta: `80`

## 🐳 Deploy com Docker (Servidor próprio)

### Build e Run

```bash
# Build da imagem
docker build -t solar-landing-page .

# Run do container
docker run -d \
  --name solar-app \
  -p 8000:8000 \
  -v solar-data:/app/data \
  -e SECRET_KEY="seu-secret-key-aqui" \
  solar-landing-page
```

### Usando docker-compose (Desenvolvimento)

```bash
# Iniciar todos os serviços
docker-compose up -d

# Ver logs
docker-compose logs -f

# Parar
docker-compose down

# Rebuild
docker-compose up -d --build
```

## 🔧 Configuração de Produção

### Variáveis de Ambiente Obrigatórias

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `SECRET_KEY` | Chave secreta para JWT (min 32 caracteres) | `abc123...xyz789` |
| `DATABASE_URL` | URL do banco de dados | `sqlite:///./data/app.db` |
| `ALGORITHM` | Algoritmo de hash JWT | `HS256` |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Tempo de expiração do token | `10080` (7 dias) |

### Variáveis Opcionais

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `CORS_ORIGINS` | Origens permitidas para CORS | `*` |

### Usando PostgreSQL (Recomendado para Produção)

1. Atualize `requirements.txt` para incluir:
   ```
   psycopg2-binary
   ```

2. Configure a variável `DATABASE_URL`:
   ```
   DATABASE_URL=postgresql://user:password@host:5432/dbname
   ```

3. Rebuild a imagem

## 🔐 Segurança

### Checklist Pré-Deploy

- [ ] Altere `SECRET_KEY` para valor seguro único
- [ ] Altere senha do admin (via painel após deploy)
- [ ] Configure CORS para domínios específicos (se backend separado)
- [ ] Use HTTPS (EasyPanel fornece automaticamente)
- [ ] Configure backup do volume `/app/data`
- [ ] Revise logs de erro regularmente

### Gerar SECRET_KEY Seguro

```bash
# Python
python -c "import secrets; print(secrets.token_urlsafe(32))"

# OpenSSL
openssl rand -base64 32

# Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

## 📊 Monitoramento

### Health Check

```bash
# Verificar se a aplicação está rodando
curl https://seu-dominio.com/health

# Resposta esperada:
# {"status": "ok"}
```

### Logs

```bash
# Docker
docker logs -f solar-app

# Docker Compose
docker-compose logs -f backend
```

## 🔄 Backup e Restore

### Backup do banco de dados

```bash
# Copiar banco SQLite do container
docker cp solar-app:/app/data/app.db ./backup-$(date +%Y%m%d).db

# Via volume (se usando volume nomeado)
docker run --rm -v solar-data:/data -v $(pwd):/backup alpine tar czf /backup/backup-$(date +%Y%m%d).tar.gz /data
```

### Restore

```bash
# Copiar backup para o container
docker cp ./backup.db solar-app:/app/data/app.db

# Reiniciar container
docker restart solar-app
```

## 🚀 CI/CD com GitHub Actions

Crie `.github/workflows/deploy.yml`:

```yaml
name: Deploy to EasyPanel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Trigger EasyPanel Deploy
        run: |
          curl -X POST ${{ secrets.EASYPANEL_WEBHOOK_URL }}
```

## 🆘 Troubleshooting

### Container não inicia

1. Verifique logs: `docker logs solar-app`
2. Verifique variáveis de ambiente
3. Verifique se a porta 8000 não está em uso

### Banco de dados não persiste

1. Certifique-se de que o volume está configurado: `/app/data`
2. Verifique permissões do volume

### Frontend não carrega

1. Verifique se o build foi executado: `docker logs solar-app | grep "Frontend"`
2. Verifique a variável `VITE_API_URL` no build
3. Limpe cache do navegador

### Erros de CORS

1. Em produção all-in-one, não deve haver erro de CORS
2. Se backend separado, configure `CORS_ORIGINS` corretamente

## 📞 Suporte

Para problemas específicos do EasyPanel, consulte:
- [Documentação EasyPanel](https://easypanel.io/docs)
- [Suporte EasyPanel](https://easypanel.io/support)

---

**Bom deploy! 🎉**
