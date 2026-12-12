import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, LogOut, RefreshCw, ShieldCheck } from "lucide-react";

const apiUrl = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");
const emptyCredentials = () => ({ username: "", password: "" });

async function readResponse(response) {
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.message || `Request failed (${response.status})`);
  }
  return result;
}

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Unknown date" : date.toLocaleString();
}

export default function AdminPortal() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [username, setUsername] = useState("");
  const [enquiries, setEnquiries] = useState([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [credentials, setCredentials] = useState(emptyCredentials);

  const loadEnquiries = useCallback(async () => {
    setLoadingEnquiries(true);
    setError("");
    try {
      const response = await fetch(`${apiUrl}/enquiries`, { credentials: "include" });
      if (response.status === 401) {
        setAuthenticated(false);
        throw new Error("Your session has expired. Please sign in again.");
      }
      const result = await readResponse(response);
      setEnquiries(result.enquiries);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to load enquiries");
    } finally {
      setLoadingEnquiries(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function checkSession() {
      try {
        const response = await fetch(`${apiUrl}/auth/session`, { credentials: "include" });
        if (response.status === 401) return;
        const result = await readResponse(response);
        if (!active) return;
        setUsername(result.username);
        setAuthenticated(true);
        const enquiryResponse = await fetch(`${apiUrl}/enquiries`, { credentials: "include" });
        if (enquiryResponse.status === 401) {
          setAuthenticated(false);
          return;
        }
        const enquiryResult = await readResponse(enquiryResponse);
        if (active) setEnquiries(enquiryResult.enquiries);
      } catch (requestError) {
        if (active) {
          setError(requestError instanceof Error ? requestError.message : "Unable to connect to the admin API");
        }
      } finally {
        if (active) setCheckingSession(false);
      }
    }
    checkSession();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const clearCredentials = () => setCredentials(emptyCredentials());
    window.addEventListener("pagehide", clearCredentials);
    window.addEventListener("pageshow", clearCredentials);
    return () => {
      window.removeEventListener("pagehide", clearCredentials);
      window.removeEventListener("pageshow", clearCredentials);
    };
  }, []);

  const signIn = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const body = JSON.stringify(credentials);
    setCredentials(emptyCredentials());
    try {
      const response = await fetch(`${apiUrl}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body
      });
      const result = await readResponse(response);
      setUsername(result.username);
      setAuthenticated(true);
      await loadEnquiries();
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to sign in");
    } finally {
      setSubmitting(false);
    }
  };

  const signOut = async () => {
    setError("");
    setCredentials(emptyCredentials());
    try {
      const response = await fetch(`${apiUrl}/auth/logout`, {
        method: "POST",
        credentials: "include"
      });
      await readResponse(response);
      setAuthenticated(false);
      setUsername("");
      setEnquiries([]);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to sign out");
    }
  };

  return <main className="admin-page">
    <header className="admin-header">
      <a className="admin-brand" href="/"><span className="admin-brand-mark">A</span><span>ACRE<span>SCOUT</span><small>ADMINISTRATION</small></span></a>
      <a className="admin-home-link" href="/"><ArrowLeft size={15} /> BACK TO WEBSITE</a>
    </header>

    {checkingSession ? <div className="admin-loading" role="status">Checking your session...</div> : authenticated ? <section className="admin-dashboard">
      <div className="admin-dashboard-heading">
        <div><p className="admin-eyebrow">PRIVATE ADMIN AREA</p><h1>Enquiry inbox</h1><p>Signed in as <strong>{username}</strong></p></div>
        <div className="admin-dashboard-actions">
          <button className="admin-secondary-button" type="button" onClick={loadEnquiries} disabled={loadingEnquiries}><RefreshCw size={15} /> {loadingEnquiries ? "REFRESHING" : "REFRESH"}</button>
          <button className="admin-secondary-button" type="button" onClick={signOut}><LogOut size={15} /> SIGN OUT</button>
        </div>
      </div>
      {error && <p className="admin-error" role="alert">{error}</p>}
      <div className="admin-summary"><span><strong>{enquiries.length}</strong> {enquiries.length === 1 ? "ENQUIRY" : "ENQUIRIES"}</span><span>Newest first</span></div>
      {loadingEnquiries ? <div className="admin-empty" role="status">Loading enquiries...</div> : enquiries.length === 0 ? <div className="admin-empty">No enquiries have been submitted yet.</div> : <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>RECEIVED</th><th>NAME</th><th>CONTACT</th><th>INTEREST</th><th>MESSAGE</th></tr></thead>
          <tbody>{enquiries.map((enquiry, index) => <tr key={enquiry._id || `${enquiry.createdAt}-${index}`}>
            <td>{formatDate(enquiry.createdAt)}</td>
            <td className="admin-name-cell">{enquiry.name}</td>
            <td><a href={`tel:${enquiry.phone}`}>{enquiry.phone}</a>{enquiry.email && <a className="admin-email" href={`mailto:${enquiry.email}`}>{enquiry.email}</a>}</td>
            <td>{enquiry.type}</td>
            <td className="admin-message-cell">{enquiry.message || "—"}</td>
          </tr>)}</tbody>
        </table>
      </div>}
    </section> : <section className="admin-login-wrap">
      <form className="admin-login-card" onSubmit={signIn}>
        <div className="admin-login-icon"><ShieldCheck size={23} /></div>
        <p className="admin-eyebrow">ACRESCOUT ADMIN</p>
        <h1>Welcome back.</h1>
        <p className="admin-login-copy">Sign in to view and manage customer enquiries.</p>
        {error && <p className="admin-error" role="alert">{error}</p>}
        <label>USER ID<input autoComplete="username" required maxLength="64" value={credentials.username} onChange={(event) => setCredentials({ ...credentials, username: event.target.value })} /></label>
        <label>PASSWORD<input type="password" autoComplete="current-password" required maxLength="256" value={credentials.password} onChange={(event) => setCredentials({ ...credentials, password: event.target.value })} /></label>
        <button className="admin-login-button" type="submit" disabled={submitting}>{submitting ? "SIGNING IN..." : "SIGN IN"}</button>
        <p className="admin-login-footnote">Admin access is configured on the backend.</p>
      </form>
    </section>}
  </main>;
}
