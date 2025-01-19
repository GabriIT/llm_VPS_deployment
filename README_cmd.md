#Stop
docker compose -f docker-compose.prod.yml up down

# Start after chenges
docker compose -f docker-compose.prod.yml up --build -d