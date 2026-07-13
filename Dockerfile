# Usar a imagem base do Python
FROM python:3.12-slim

# Definir o diretório de trabalho
WORKDIR /app

# Copiar os arquivos de dependência primeiro para aproveitar cache de camadas do Docker
COPY requirements.txt .

# Atualizar pip e instalar dependências do projeto
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# Copiar o restante do código do projeto
COPY . .

# Expor a porta do Bottle
EXPOSE 8080

# Rodar a aplicação
CMD ["python3", "route.py"]
