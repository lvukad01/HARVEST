# API authentication

Set `JWT_SECRET` to a unique random secret in `apps/api/.env` before starting the API. Do not commit the `.env` file. `JWT_EXPIRES_IN_SECONDS` controls access-token lifetime and defaults to 3600 seconds.

The API uses stateless bearer tokens. `POST /api/auth/logout` confirms logout, but it cannot revoke an already issued token. The client must delete its token; a copied token remains usable until it expires. For immediate revocation, the API would need server-side session or token-revocation storage.

JWT authentication is enabled globally. New routes require a valid bearer token unless marked with `@Public()`. Restrict a route to one or more Prisma roles with `@Roles(Role.ADMIN)` (or `Role.CUSTOMER` / `Role.OPG`); the global role guard checks the user's current database role on each request.

## Transport security (NFR-3)

The API's `http://localhost` listener and Vite CORS origin are for local development only. Production must expose the API through HTTPS with TLS terminated at a trusted ingress or reverse proxy; cleartext HTTP must be redirected to HTTPS or blocked. This repository has no production ingress or TLS configuration, so the deployment must provide and verify that HTTPS layer before release.
