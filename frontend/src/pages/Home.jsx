import { useAuth0 } from "@auth0/auth0-react";
import Header from "../components/Header";

export default function Home() {
  const { loginWithRedirect, isAuthenticated } = useAuth0();

  const onLogin = async () => {
    await loginWithRedirect({
      authorizationParams: {
        redirect_uri:
          import.meta.env.VITE_AUTH_REDIRECT_URI || window.location.origin,
      },
    });
  };

  return (
    <div className="page-shell">
      <Header />
      <main className="card">
        <h1>SSO Login Demo</h1>
        <p>
          This demo uses Auth0 Authorization Code Flow with PKCE to authenticate
          and obtain access tokens.
        </p>
        <div className="card-grid">
          <div className="card-item">
            <h2>Project title</h2>
            <p>Auth0 SSO Onboarding Application</p>
          </div>
          <div className="card-item">
            <h2>Auth flow</h2>
            <p>
              Users sign in with Auth0, receive an access token, and the client
              calls protected API endpoints.
            </p>
          </div>
        </div>
        <button className="primary-button" type="button" onClick={onLogin}>
          {isAuthenticated ? "Continue to Dashboard" : "Login with Auth0"}
        </button>
      </main>
    </div>
  );
}
