// Ported from design/segurinho-mockups/SignUp.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './SignUp.logic';
import { AppIcon } from '../brand';
import './SignUp.css';

export function SignUp() {
  const vals = useDC(Logic);
  return (
    <div className="sg-SignUp" style={{ width: "100%", minHeight: "100dvh", position: "relative", overflowX: "clip", boxSizing: "border-box", padding: "16px 20px 28px", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", display: "flex", flexDirection: "column" }}>
      <div aria-hidden="true" style={{ position: "absolute", top: "-140px", right: "-120px", width: "320px", height: "320px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.25", filter: "blur(64px)" }} />
      <header style={{ position: "relative", display: "flex", alignItems: "center", gap: "16px" }}>
        <Link to="/welcome" aria-label="Back" style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--surface-cloud)", color: "var(--ink)", display: "grid", placeItems: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
        <div role="progressbar" aria-label="Step 1 of 4" aria-valuenow={1} aria-valuemin={1} aria-valuemax={4} style={{ flexGrow: "1", height: "6px", borderRadius: "9999px", background: "var(--cobalt-tint)" }}>
          <div style={{ width: "25%", height: "6px", borderRadius: "9999px", background: "var(--cobalt)" }} />
        </div>
      </header>
      <div className="an-up" style={{ position: "relative", marginTop: "40px" }}>
        <AppIcon mark="wrap" size={vals.iconSize} />
        {' '}
        <h1 style={{ margin: "24px 0 0", font: "700 32px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>Create an account</h1>
        <p style={{ margin: "10px 0 0", fontSize: "17px", lineHeight: "26px", color: "var(--ink-muted)" }}>It keeps your policies private and lets us tell you before anything changes.</p>
      </div>
      <div style={{ flexGrow: "1" }} />
      <div className="an-up" style={{ position: "relative", display: "grid", gap: "12px", animationDelay: "0.1s" }}>
        <Link to="/welcome/connect" className="sg-btn" style={{ height: "52px", justifyContent: "center", gap: "10px", background: "var(--ink)", color: "var(--white)", fontSize: "16px", textDecoration: "none" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.8-3.5.8-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.2.9-1.3 1.3-2.5 1.3-2.6 0 0-2.5-1-2.5-3.7zM14.2 5.6c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3z" />
          </svg>
          {" Continue with Apple "}
        </Link>
        <Link to="/welcome/connect" className="sg-btn sg-btn-secondary" style={{ height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Continue with Google</Link>
        <Link to="/welcome/connect" className="sg-btn sg-btn-ghost" style={{ height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Use email instead</Link>
        <p style={{ margin: "4px 0 0", textAlign: "center", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>
          {"By continuing you agree to our "}
          <a href="#">terms</a>
          {" and "}
          <a href="#">privacy policy</a>
          .
        </p>
      </div>
    </div>
  );
}
