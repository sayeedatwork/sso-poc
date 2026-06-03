# Auth0 SSO Onboarding POC

A simplified React + Vite proof-of-concept demonstrating Auth0 authentication, protected routes, and role-based authorization for a small onboarding app.

## Key features

- Public landing page with SSO login flow
- Auth0 Authorization Code Flow with PKCE
- Access token retrieval using `getAccessTokenSilently()`
- Protected dashboard route for authenticated users
- Admin-only route guarded by role checks
- Role handling via Auth0 custom claim or fallback mock roles
- Axios API client attaching bearer tokens automatically
- Loading, error, and unauthorized states

## Auth0 setup

1. Create an Auth0 application configured for Single Page Applications.
2. Set the callback URL to `http://localhost:4173/callback`.
3. Add the API audience value to the application settings.
4. Copy `.env.example` to `.env` and configure the values:

```env
VITE_AUTH_DOMAIN=your-auth0-domain
VITE_AUTH_CLIENT_ID=your-client-id
VITE_AUTH_AUDIENCE=your-auth0-audience
VITE_AUTH_REDIRECT_URI=http://localhost:4173/callback
VITE_API_BASE_URL=http://localhost:5000/api
```

## Application flow

- `/` is the public home page.
- `/login` triggers Auth0 login via `loginWithRedirect()`.
- `/callback` finalizes Auth0 authentication.
- `/dashboard` is available to authenticated users.
- `/admin` is accessible only to users with the `admin` role.
- `/unauthorized` shows access denied.

## Route protection

Protected routes are enforced by `src/auth/ProtectedRoute.jsx`.

- Unauthenticated users are redirected to `/login`.
- Authenticated users without the required role are redirected to `/unauthorized`.

## Role handling

Role extraction is implemented in `src/auth/permissions.js`.

- Uses the Auth0 claim `https://rbac-app.com/roles` when available.
- Falls back to mock role logic based on email suffix.
- Permission mapping is defined in `rolePermissions`.

## API integration

`src/api/apiClient.js` creates an Axios instance with an auth interceptor. Supported endpoints:

- `GET /api/profile`
- `GET /api/permissions`
- `GET /api/orders`

If the backend is unavailable, the app falls back to mocked profile and permission data.

## Security considerations

- Tokens are managed by the Auth0 SDK and not manually persisted in local storage.
- Client route protection is useful for UX, but backend authorization must still be enforced in production.

## Notes

- This POC is intentionally minimal and focused on onboarding, not a complete enterprise dashboard.
- The `admin` route is protected by client-side role checks and assumes backend security for real-world use.
