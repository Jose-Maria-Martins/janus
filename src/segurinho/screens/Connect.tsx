// Ported from design/segurinho-mockups/Connect.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './Connect.logic';
import './Connect.css';

export function Connect() {
  const vals = useDC(Logic);
  return (
    <div className="sg-Connect" style={{ width: "100%", minHeight: "100dvh", overflowX: "clip", boxSizing: "border-box", padding: "16px 20px 28px", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", display: "flex", flexDirection: "column" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <Link to="/welcome/account" aria-label="Back" style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--surface-cloud)", color: "var(--ink)", display: "grid", placeItems: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
        <div role="progressbar" aria-label="Step 2 of 4" aria-valuenow={2} aria-valuemin={1} aria-valuemax={4} style={{ flexGrow: "1", height: "6px", borderRadius: "9999px", background: "var(--cobalt-tint)" }}>
          <div style={{ width: "50%", height: "6px", borderRadius: "9999px", background: "var(--cobalt)" }} />
        </div>
      </header>
      <h1 style={{ margin: "28px 0 0", font: "700 32px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>How should we get your policies?</h1>
      <p style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: "24px", color: "var(--ink-muted)" }}>Pick whatever works best for you. You can add more later.</p>
      <div role="radiogroup" aria-label="How to add your policies" style={{ display: "grid", gap: "12px", marginTop: "28px" }}>
        {vals.options.map((o: any, _k: number) => (
          <button key={_k} type="button" role="radio" aria-checked={o.checked} onClick={o.pick} className="opt an-up" style={{ display: "flex", alignItems: "center", gap: "14px", padding: "18px 16px", border: "0", borderRadius: "20px", background: o.bg, boxShadow: o.ring, textAlign: "left", color: "var(--ink)", animationDelay: o.delay }}>
            <span style={{ width: "52px", height: "52px", borderRadius: "16px", background: o.tileBg, color: o.tileInk, display: "grid", placeItems: "center" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={o.d} />
              </svg>
            </span>
            <span style={{ flexGrow: "1", minWidth: "0" }}>
              <span style={{ display: "block", fontSize: "17px", lineHeight: "24px", fontWeight: "700" }}>{o.title}</span>
              {' '}
              <span style={{ display: "block", marginTop: "2px", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>{o.sub}</span>
            </span>
            <span aria-hidden="true" style={{ width: "24px", height: "24px", borderRadius: "9999px", boxShadow: o.radio, display: "grid", placeItems: "center" }}>
              <span style={{ width: "12px", height: "12px", borderRadius: "9999px", background: o.dot }} />
            </span>
          </button>
        ))}
      </div>
      <div style={{ flexGrow: "1" }} />
      <Link to="/welcome/insurers" className="sg-btn sg-btn-primary" style={{ height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>{vals.cta}</Link>
    </div>
  );
}
