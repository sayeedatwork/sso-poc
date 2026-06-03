# React SSO Login POC Mock API

A lightweight Express mock API server for a React SSO login proof-of-concept. It supports both mock mode and Auth0 token validation mode.

## Features

- Mock API responses stored in `/mock-data`
- Optional Auth0 JWT validation using `express-oauth2-jwt-bearer`
- Lightweight Express server with `cors` and `dotenv`
- Standardized error responses
- Health check endpoint
- Simple request logging for access and unauthorized requests

## Installation

```bash
npm install
```

## Environment setup

Copy `.env.example` to `.env` and configure the values:

```env
PORT=4000
ENABLE_AUTH=false
AUTH0_DOMAIN=
AUTH0_AUDIENCE=
```

## Mock mode

When `ENABLE_AUTH=false`, the server returns static mock responses from `/mock-data` without validating bearer tokens.

## Auth0 mode

When `ENABLE_AUTH=true`, the server validates requests with Auth0 access tokens using the configured `AUTH0_DOMAIN` and `AUTH0_AUDIENCE`.

Example `.env` for Auth0 mode:

```env
PORT=4000
ENABLE_AUTH=true
AUTH0_DOMAIN=your-tenant.us.auth0.com
AUTH0_AUDIENCE=https://rbac-api
```

## Running locally

```bash
npm run dev
```

Or production mode:

```bash
npm start
```

## Available APIs

### Health check

```http
GET /health
```

Response:

```json
{ "status": "ok" }
```

### Profile

```http
GET /api/profile
```

Response:

```json
{
  "id": "auth0|123",
  "name": "John Doe",
  "email": "john@example.com",
  "picture": "https://example.com/avatar.jpg",
  "role": "admin"
}
```

### Permissions

```http
GET /api/permissions
```

Response:

```json
{
  "permissions": ["VIEW_DASHBOARD", "VIEW_ADMIN", "MANAGE_USERS"]
}
```

### Orders

```http
GET /api/orders
```

Response:

```json
[
  { "id": 1, "orderNumber": "ORD001", "status": "Completed" },
  { "id": 2, "orderNumber": "ORD002", "status": "Pending" }
]
```

## Bearer token usage

In Auth0 mode, include the access token in the `Authorization` header:

```http
Authorization: Bearer <token>
```

In mock mode, tokens are ignored and requests succeed without validation.

## Error format

Error responses follow this structure:

```json
{
  "success": false,
  "message": "Error message"
}
```
