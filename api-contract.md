# API Contract

Base URL: `http://localhost:4000/api`

## Health
- `GET /health` -> `200 OK` `{ "status": "ok", "timestamp": "..." }`

## Products
- `GET /products` -> `200 OK` `Product[]`
- `GET /products/:slug` -> `200 OK` `Product` | `404 Not Found`

## Cart
- `GET /cart/:cartId` -> `200 OK` `Cart`
- `POST /cart/:cartId/items` -> `201 Created` `Cart` (body: `{ productId, variantId, title, price, quantity }`)
- `PATCH /cart/:cartId/items/:itemId` -> `200 OK` `Cart` (body: `{ quantity }`)
- `DELETE /cart/:cartId/items/:itemId` -> `200 OK` `Cart`
