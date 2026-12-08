# Monorepo Architecture

## Workspaces
- `client`: Next.js App Router storefront with keyboard-accessible controls (`CartDrawer`, `VariantSelector`, `ProductCard`) and a typed `apiClient`.
- `server`: Express + TypeScript backend exposing health, catalog, and cart endpoints behind route -> controller -> service layers.
- `docs`: Architecture decisions, accessibility audit notes, and API contract specifications.
- `test`: Playwright end-to-end keyboard flows, Node integration tests for cart state, and Lighthouse CI configuration.

## Data Flow
1. Storefront pages and components call `apiClient` methods (`GET /api/products`, `GET /api/cart/:cartId`, `POST /api/cart/:cartId/items`).
2. `server` validates payloads at the controller boundary and delegates state mutations to `productService` and `cartService`.
3. Errors propagate through `errorHandler` to return consistent JSON error responses.
