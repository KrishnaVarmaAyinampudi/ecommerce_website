# order-service
Spring Boot service handling orders.

## Run
- Ensure PostgreSQL is running and has database `ecommerce`.
- Update credentials in `src/main/resources/application.properties`.
- Start:
```bash
mvn spring-boot:run
```
- Endpoints (behind gateway as `/api/orders`):
  - `GET /orders`
  - `GET /orders/{id}`
  - `POST /orders` with body:
```json
{
  "customerName": "Alice",
  "items": [
    {"productId": 1, "name": "Sample", "price": 19.99, "quantity": 2}
  ]
}
```
