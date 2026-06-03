import { Link } from "react-router-dom";
import Header from "../components/Header";

export default function Unauthorized() {
  return (
    <div className="page-shell">
      <Header />
      <main className="card">
        <h1>Access denied</h1>
        <p>You do not have permission to view this page.</p>
        <Link to="/dashboard" className="primary-button">
          Return to dashboard
        </Link>
      </main>
    </div>
  );
}
