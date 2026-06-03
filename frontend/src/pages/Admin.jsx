import { useEffect, useState } from "react";
import Header from "../components/Header";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { fetchPermissions } from "../api/apiClient";

export default function Admin() {
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const loadPermissions = async () => {
      try {
        const data = await fetchPermissions();
        if (active) setPermissions(data);
      } catch {
        if (active) {
          setError(
            "Unable to load permissions from backend. Showing default admin capabilities.",
          );
          setPermissions(["VIEW_DASHBOARD", "VIEW_ADMIN", "MANAGE_USERS"]);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadPermissions();
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="page-shell">
      <Header />
      <main className="card">
        <h1>Admin panel</h1>
        {error ? <ErrorMessage message={error} /> : null}
        <p>This area is reserved for Admin users only.</p>
        <div className="box">
          <h2>Permissions</h2>
          <ul>
            {permissions.map((permission) => (
              <li key={permission}>{permission}</li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
