import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

export default function Header() {
  const { isAuthenticated, logout } = useAuth0();

  return (
    <header className="header-shell">
      <div>
        <Link to="/" className="brand">
          SSO Onboarding POC
        </Link>
      </div>
      <div className="nav-actions">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/admin">Admin</Link>
        {isAuthenticated ? (
          <button
            type="button"
            onClick={() => logout({ returnTo: window.location.origin })}
          >
            Logout
          </button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </header>
  );
}
