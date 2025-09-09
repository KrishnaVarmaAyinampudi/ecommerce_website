# product-service
Spring Boot service managing products.

## Run
- Ensure PostgreSQL is running and has database `ecommerce`.
- Update credentials in `src/main/resources/application.properties`.
- Start:
```bash
mvn spring-boot:run
```
- Endpoints (behind gateway as `/api/products`):
  - `GET /products`
  - `GET /products/{id}`
  - `POST /products`
  - `PUT /products/{id}`
  - `DELETE /products/{id}`
