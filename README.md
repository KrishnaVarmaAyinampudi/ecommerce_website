# E‑Commerce Store (React + TypeScript + Spring Boot Microservices + PostgreSQL)

## Services
- `services/api-gateway` — Spring Cloud Gateway (routes `/api/products/**` and `/api/orders/**`).
- `services/product-service` — CRUD for products (PostgreSQL).
- `services/order-service` — Place and list orders (PostgreSQL).
- `frontend/` — React + TypeScript (Vite) SPA.

## Quick Start
1) **PostgreSQL**
Create database (defaults expect user `postgres` / pass `postgres`):
```sql
CREATE DATABASE ecommerce;
```
> Update credentials in each service's `src/main/resources/application.properties` 

2) **Run product-service (8081)**
```bash
cd services/product-service
mvn spring-boot:run
```

3) **Run order-service (8082)**
```bash
cd services/order-service
mvn spring-boot:run
```

4) **Run API Gateway (8080)**
```bash
cd services/api-gateway
mvn spring-boot:run
```
Routes:
- `http://localhost:8080/api/products` → product-service
- `http://localhost:8080/api/orders` → order-service

5) **Run Frontend (5173)**
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`

## Seed Data (optional)
POST a product:
```bash
curl -X POST http://localhost:8081/products -H "Content-Type: application/json" -d '{
  "name":"Sample Tee",
  "description":"Comfortable cotton tee",
  "price":19.99,
  "stock":100,
  "imageUrl":"https://picsum.photos/300/200"
}'
```
Or via gateway:
```bash
curl -X POST http://localhost:8080/api/products -H "Content-Type: application/json" -d '{
  "name":"Sample Tee",
  "description":"Comfortable cotton tee",
  "price":19.99,
  "stock":100
}'
```

