// Ported from design/segurinho-mockups/Consent.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './Consent.logic';
import './Consent.css';

export function Consent() {
  const vals = useDC(Logic);
  return (
    <div className="sg-Consent" style={{ width: "100%", minHeight: "100dvh", overflowX: "clip", boxSizing: "border-box", padding: "16px 20px 28px", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", display: "flex", flexDirection: "column" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <Link to="/welcome/insurers" aria-label="Back" style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--surface-cloud)", color: "var(--ink)", display: "grid", placeItems: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
        <div role="progressbar" aria-label="Step 4 of 4" aria-valuenow={4} aria-valuemin={1} aria-valuemax={4} style={{ flexGrow: "1", height: "6px", borderRadius: "9999px", background: "var(--cobalt)" }} />
      </header>
      <h1 style={{ margin: "28px 0 0", font: "700 32px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>Can we have a word with your insurers?</h1>
      <p style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: "24px", color: "var(--ink-muted)" }}>The broker agreement, in plain words:</p>
      <ul style={{ listStyle: "none", margin: "24px 0 0", padding: "0", display: "grid", gap: "18px" }}>
        {vals.can.map((c: any, _k: number) => (
          <li key={_k} className="an-up" style={{ display: "flex", gap: "14px", alignItems: "flex-start", animationDelay: c.delay }}>
            <span style={{ width: "40px", height: "40px", borderRadius: "12px", background: "var(--cobalt-soft)", color: "var(--link)", display: "grid", placeItems: "center" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={c.d} />
              </svg>
            </span>
            <span>
              <span style={{ display: "block", fontSize: "16px", lineHeight: "22px", fontWeight: "700" }}>{c.title}</span>
              {' '}
              <span style={{ display: "block", marginTop: "2px", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>{c.text}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="an-up" style={{ marginTop: "24px", padding: "18px", borderRadius: "20px", background: "var(--ink)", color: "var(--white)", animationDelay: "0.3s" }}>
        <p style={{ margin: "0", font: "700 17px/1.35 var(--font-display)" }}>We never buy, switch or cancel anything without your yes.</p>
        <p style={{ margin: "6px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--on-cobalt-muted)" }}>Cancel the agreement any time, in the app.</p>
      </div>
      <a href="#" style={{ marginTop: "16px", fontSize: "14px", fontWeight: "600", textDecoration: "none" }}>Read the full agreement (4 pages)</a>
      <div style={{ flexGrow: "1" }} />
      <div style={{ display: "grid", gap: "10px" }}>
        <Link to="/welcome/arriving" className="sg-btn sg-btn-primary" style={{ height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Sign with Chave Móvel Digital</Link>
        <p style={{ margin: "0", textAlign: "center", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>Signing also gives us your NIF.</p>
      </div>
    </div>
  );
}
