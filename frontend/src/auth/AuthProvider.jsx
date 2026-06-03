import { Auth0Provider, useAuth0 } from "@auth0/auth0-react";
import { useEffect } from "react";
import { registerAuthInterceptor } from "../api/apiClient";

const domain = import.meta.env.VITE_AUTH_DOMAIN || "";
const clientId = import.meta.env.VITE_AUTH_CLIENT_ID || "";
const audience = import.meta.env.VITE_AUTH_AUDIENCE || "";
const redirectUri =
  import.meta.env.VITE_AUTH_REDIRECT_URI ||
  `${window.location.origin}/callback`;

function AuthInterceptor({ children }) {
  const { getAccessTokenSilently } = useAuth0();

  useEffect(() => {
    registerAuthInterceptor(getAccessTokenSilently);
  }, [getAccessTokenSilently]);

  return children;
}

export function AuthProvider({ children }) {
  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      authorizationParams={{
        audience,
        redirect_uri: redirectUri,
        scope: "openid profile email",
      }}
      useRefreshTokens={true}
      cacheLocation="memory"
    >
      <AuthInterceptor>{children}</AuthInterceptor>
    </Auth0Provider>
  );
}
