import { useEffect, useMemo, useState } from "react";
import { useAuth0 } from "@auth0/auth0-react";
import Header from "../components/Header";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { fetchProfile } from "../api/apiClient";
import { usePermissions } from "../auth/permissions";

function parseJwt(token) {
  try {
    const [, payload] = token.split(".");
    return JSON.parse(atob(payload.replace(/-/g, "+").replace(/_/g, "/")));
  } catch {
    return null;
  }
}

export default function Dashboard() {
  const { getAccessTokenSilently, logout, user } = useAuth0();
  const { role } = usePermissions();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tokenInfo, setTokenInfo] = useState(null);

  useEffect(() => {
    let active = true;
    const loadProfile = async () => {
      try {
        const apiProfile = await fetchProfile();
        if (active) {
          setProfile(apiProfile);
        }
      } catch (err) {
        if (active) {
          setError("Unable to load profile from API. Showing fallback values.");
          setProfile({
            name: user?.name || "Unknown user",
            email: user?.email || "unknown@example.com",
            picture: user?.picture || "",
            role,
          });
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadProfile();
    return () => {
      active = false;
    };
  }, [user, role]);

  useEffect(() => {
    let active = true;
    const loadToken = async () => {
      try {
        const token = await getAccessTokenSilently();
        if (!active) return;
        const payload = parseJwt(token);
        setTokenInfo({
          accessToken: `${token.slice(0, 20)}...${token.slice(-20)}`,
          audience: import.meta.env.VITE_AUTH_AUDIENCE || "n/a",
          expiresAt: payload?.exp
            ? new Date(payload.exp * 1000).toLocaleString()
            : "unknown",
          issuer: payload?.iss || "unknown",
        });
      } catch {
        if (active) {
          setError(
            (current) =>
              current || "Unable to retrieve access token information.",
          );
        }
      }
    };
    loadToken();
    return () => {
      active = false;
    };
  }, [getAccessTokenSilently]);

  const signOut = () => logout({ returnTo: window.location.origin });

  const profileData = profile || {
    name: user?.name || "Unknown user",
    email: user?.email || "unknown@example.com",
    picture: user?.picture || "",
    role,
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="page-shell">
      <Header />
      <main className="card">
        <h1>Dashboard</h1>
        {error ? <ErrorMessage message={error} /> : null}
        <div className="profile-grid">
          <div className="profile-card">
            <img
              src={profileData.picture || "https://via.placeholder.com/120"}
              alt="Profile"
              className="avatar"
            />
            <h2>{profileData.name}</h2>
            <p>{profileData.email}</p>
            <p className="role-pill">Role: {profileData.role}</p>
          </div>
          <div className="profile-card">
            <h2>Token summary</h2>
            <dl>
              <dt>Audience</dt>
              <dd>{tokenInfo?.audience || "n/a"}</dd>
              <dt>Issuer</dt>
              <dd>{tokenInfo?.issuer || "n/a"}</dd>
              <dt>Expires at</dt>
              <dd>{tokenInfo?.expiresAt || "n/a"}</dd>
              <dt>Access token</dt>
              <dd>{tokenInfo?.accessToken || "n/a"}</dd>
            </dl>
          </div>
        </div>
        <button className="primary-button" type="button" onClick={signOut}>
          Logout
        </button>
      </main>
    </div>
  );
}
