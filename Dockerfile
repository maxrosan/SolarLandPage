# ============================================
# Multi-stage Dockerfile para EasyPanel
# Backend (FastAPI) + Frontend (React/Vite)
# ============================================

# ===== STAGE 1: Build Frontend =====
FROM node:18-alpine AS frontend-builder

WORKDIR /app/frontend

# Copiar package files
COPY frontend/package*.json ./

# Instalar dependências
RUN npm ci

# Copiar código fonte
COPY frontend/ ./

# Build para produção
RUN npm run build

# ===== STAGE 2: Backend + Servir Frontend =====
FROM python:3.11-slim

WORKDIR /app

# Instalar dependências do sistema
RUN apt-get update && apt-get install -y \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Copiar requirements
COPY backend/requirements.txt ./

# Instalar dependências Python
RUN pip install --no-cache-dir -r requirements.txt

# Copiar código do backend
COPY backend/ ./

# Copiar CSV de cidades brasileiras (5.570 municípios)
COPY global_horizontal_means_sedes-munic.csv ./global_horizontal_means_sedes-munic.csv

# Copiar frontend buildado do stage anterior
COPY --from=frontend-builder /app/frontend/dist ./static

# Criar diretório para o banco de dados
RUN mkdir -p /app/data

# Expor porta
EXPOSE 8000

# Variáveis de ambiente padrão
ENV PYTHONUNBUFFERED=1
ENV DATABASE_URL=sqlite:///./data/app.db

# Comando de inicialização
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
