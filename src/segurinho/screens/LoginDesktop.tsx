// Ported from design/segurinho-mockups/LoginDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './LoginDesktop.logic';
import { AppIcon, Logo } from '../brand';
import './LoginDesktop.css';

export function LoginDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-LoginDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <aside style={{ position: "relative", overflow: "hidden", flex: "1 1 340px", boxSizing: "border-box", padding: "32px 32px 28px", background: "var(--surface-cloud)", display: "flex", flexDirection: "column", gap: "40px" }}>
        <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-140px", left: "-120px", width: "380px", height: "380px", borderRadius: "9999px", background: "var(--cobalt)", opacity: "0.16", filter: "blur(70px)" }} />
        <div aria-hidden="true" className="an-glow" style={{ position: "absolute", bottom: "-120px", right: "-120px", width: "340px", height: "340px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.25", filter: "blur(70px)", animationDelay: "-6s" }} />
        <Link to="/welcome" aria-label="Segurinho" style={{ position: "relative", alignSelf: "flex-start", textDecoration: "none" }}>
          <Logo mark="wrap" size={vals.logoSize} />
        </Link>
        <p style={{ position: "relative", margin: "auto 0", font: "700 28px/1.3 var(--font-display)", letterSpacing: "-0.01em" }}>All your policies and claims, in one place.</p>
      </aside>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", padding: "32px 48px 48px", display: "flex", flexDirection: "column" }}>
        <div style={{ flexGrow: "1", width: "100%", maxWidth: "560px", margin: "0 auto", display: "flex", flexDirection: "column", justifyContent: "center", padding: "24px 0" }}>
          <Link to="/welcome" className="sg-btn sg-btn-ghost sg-btn-sm" style={{ alignSelf: "flex-start", gap: "6px", paddingLeft: "8px", textDecoration: "none" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Back
          </Link>
          <div className="an-up" style={{ marginTop: "32px" }}>
            <AppIcon mark="wrap" size={vals.iconSize} />
            {' '}
            <h1 style={{ margin: "24px 0 0", font: "700 40px/1.15 var(--font-display)", letterSpacing: "-0.02em" }}>Welcome back</h1>
            <p style={{ margin: "12px 0 0", fontSize: "18px", lineHeight: "28px", color: "var(--ink-muted)" }}>Log in to see your policies and claims.</p>
          </div>
          <div className="an-up" style={{ display: "grid", gap: "18px", maxWidth: "420px", marginTop: "36px", animationDelay: ".1s" }}>
            <div className="sg-field" style={{ maxWidth: "none" }}>
              <label htmlFor="login-email" className="sg-field-label">Email</label>
              <input id="login-email" className="sg-input" type="email" autoComplete="username" defaultValue={vals.email} />
            </div>
            <div className="sg-field" style={{ maxWidth: "none" }}>
              <label htmlFor="login-password" className="sg-field-label">Password</label>
              <input id="login-password" className="sg-input" type="password" autoComplete="current-password" defaultValue={vals.password} />
            </div>
            <a href="#" style={{ justifySelf: "start", fontSize: "14px", fontWeight: "600", textDecoration: "none" }}>Forgot your password?</a>
            <Link to="/" className="sg-btn sg-btn-primary" style={{ height: "52px", marginTop: "6px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Log in</Link>
            <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>
              {"New here? "}
              <Link to="/welcome/account" style={{ fontWeight: "600", textDecoration: "none" }}>Create an account</Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
