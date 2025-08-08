#Stop
docker compose -f docker-compose.prod.yml up down

# Start after chenges
docker compose -f docker-compose.prod.yml up --build -d

# Build with no-cache
docker compose -f docker-compose.prod.yml build --no-cache
docker compose -f docker-compose.prod.yml up

# env

lchain env for llm_app.py

pip install --upgrade langchain langchain-community
