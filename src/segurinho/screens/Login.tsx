// Ported from design/segurinho-mockups/Login.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './Login.logic';
import { AppIcon } from '../brand';
import './Login.css';

export function Login() {
  const vals = useDC(Logic);
  return (
    <div className="sg-Login" style={{ width: "100%", minHeight: "100dvh", position: "relative", overflowX: "clip", boxSizing: "border-box", padding: "16px 20px 28px", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", display: "flex", flexDirection: "column" }}>
      <div aria-hidden="true" style={{ position: "absolute", top: "-140px", right: "-120px", width: "320px", height: "320px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.25", filter: "blur(64px)" }} />
      <header style={{ position: "relative", display: "flex", alignItems: "center", gap: "16px" }}>
        <Link to="/welcome" aria-label="Back" style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--surface-cloud)", color: "var(--ink)", display: "grid", placeItems: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
      </header>
      <div className="an-up" style={{ position: "relative", marginTop: "32px" }}>
        <AppIcon mark="wrap" size={vals.iconSize} />
        {' '}
        <h1 style={{ margin: "24px 0 0", font: "700 32px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>Welcome back</h1>
        <p style={{ margin: "10px 0 0", fontSize: "17px", lineHeight: "26px", color: "var(--ink-muted)" }}>Log in to see your policies and claims.</p>
      </div>
      <div className="an-up" style={{ position: "relative", display: "grid", gap: "18px", marginTop: "32px", animationDelay: "0.08s" }}>
        <div className="sg-field" style={{ maxWidth: "none" }}>
          <label htmlFor="login-email" className="sg-field-label">Email</label>
          <input id="login-email" className="sg-input" type="email" autoComplete="username" defaultValue={vals.email} />
        </div>
        <div className="sg-field" style={{ maxWidth: "none" }}>
          <label htmlFor="login-password" className="sg-field-label">Password</label>
          <input id="login-password" className="sg-input" type="password" autoComplete="current-password" defaultValue={vals.password} />
        </div>
        <a href="#" style={{ justifySelf: "start", fontSize: "14px", fontWeight: "600", textDecoration: "none" }}>Forgot your password?</a>
      </div>
      <div style={{ flexGrow: "1" }} />
      <div className="an-up" style={{ position: "relative", display: "grid", gap: "12px", animationDelay: "0.16s" }}>
        <Link to="/" className="sg-btn sg-btn-primary" style={{ height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Log in</Link>
        <p style={{ margin: "4px 0 0", textAlign: "center", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>
          {"New here? "}
          <Link to="/welcome/account" style={{ fontWeight: "600", textDecoration: "none" }}>Create an account</Link>
        </p>
      </div>
    </div>
  );
}
