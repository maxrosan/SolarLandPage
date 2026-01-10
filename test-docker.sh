#!/bin/bash

# Script para testar o build Docker localmente

echo "🐳 Testando build Docker..."

# Cores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Build
echo -e "${YELLOW}1. Building Docker image...${NC}"
docker build -t solar-landing-test .

if [ $? -ne 0 ]; then
    echo "❌ Build falhou!"
    exit 1
fi

echo -e "${GREEN}✅ Build concluído!${NC}"

# Run
echo -e "${YELLOW}2. Starting container...${NC}"
docker run -d \
    --name solar-test \
    -p 8000:8000 \
    -e SECRET_KEY="test-secret-key-change-in-production-min-32-chars" \
    solar-landing-test

if [ $? -ne 0 ]; then
    echo "❌ Container falhou ao iniciar!"
    exit 1
fi

echo -e "${GREEN}✅ Container iniciado!${NC}"

# Aguardar inicialização
echo -e "${YELLOW}3. Aguardando inicialização...${NC}"
sleep 5

# Teste de health
echo -e "${YELLOW}4. Testando health endpoint...${NC}"
curl -s http://localhost:8000/health

if [ $? -eq 0 ]; then
    echo -e "\n${GREEN}✅ Health check OK!${NC}"
else
    echo -e "\n❌ Health check falhou!"
    docker logs solar-test
    docker stop solar-test
    docker rm solar-test
    exit 1
fi

echo -e "\n${YELLOW}5. Testando frontend...${NC}"
curl -s -o /dev/null -w "%{http_code}" http://localhost:8000/

echo -e "\n${GREEN}✅ Teste concluído!${NC}"
echo -e "\n📍 Acesse: http://localhost:8000"
echo -e "📍 API Docs: http://localhost:8000/docs"
echo -e "\n📝 Para ver logs: docker logs -f solar-test"
echo -e "🛑 Para parar: docker stop solar-test && docker rm solar-test"
