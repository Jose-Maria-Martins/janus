// Ported from design/segurinho-mockups/Insurers.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './Insurers.logic';
import './Insurers.css';

export function Insurers() {
  const vals = useDC(Logic);
  return (
    <div className="sg-Insurers" style={{ width: "100%", minHeight: "100dvh", overflowX: "clip", boxSizing: "border-box", padding: "16px 20px 28px", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", display: "flex", flexDirection: "column" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <Link to="/welcome/connect" aria-label="Back" style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--surface-cloud)", color: "var(--ink)", display: "grid", placeItems: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
        <div role="progressbar" aria-label="Step 3 of 4" aria-valuenow={3} aria-valuemin={1} aria-valuemax={4} style={{ flexGrow: "1", height: "6px", borderRadius: "9999px", background: "var(--cobalt-tint)" }}>
          <div style={{ width: "75%", height: "6px", borderRadius: "9999px", background: "var(--cobalt)" }} />
        </div>
      </header>
      <h1 style={{ margin: "28px 0 0", font: "700 32px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>Who are you insured with?</h1>
      <p style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: "24px", color: "var(--ink-muted)" }}>Tick every insurer that sends you letters or charges your card.</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "10px", marginTop: "28px" }}>
        {vals.insurers.map((i: any, _k: number) => (
          <button key={_k} type="button" aria-pressed={i.pressed} onClick={i.flip} className="tile an-pop" style={{ position: "relative", display: "grid", justifyItems: "center", gap: "8px", padding: "18px 4px 14px", border: "0", borderRadius: "18px", background: i.bg, boxShadow: i.ring, color: "var(--ink)", animationDelay: i.delay }}>
            <span aria-hidden="true" style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--surface-raised)", boxShadow: "inset 0 0 0 1px var(--line), 0 2px 6px rgba(11,19,43,0.06)", display: "grid", placeItems: "center", overflow: "hidden", font: "700 14px/1 var(--font-display)" }}>
              {i.hasLogo ? (
                <>
                  <img src={i.logo} alt="" style={{ width: i.logoW, height: i.logoW, objectFit: "contain" }} />
                </>
              ) : null}
              {i.noLogo ? (
                <>
                  <span style={{ width: "100%", height: "100%", background: i.phBg, color: "var(--white)", display: "grid", placeItems: "center" }}>
                    <svg width="45%" height="45%" viewBox="0 0 24 24">
                      <path d={i.phD} fill="currentColor" fillRule="evenodd" />
                    </svg>
                  </span>
                </>
              ) : null}
            </span>
            <span style={{ fontSize: "13px", lineHeight: "18px", fontWeight: "600" }}>{i.name}</span>
            {i.on ? (
              <>
                <span aria-hidden="true" className="an-tick" style={{ position: "absolute", top: "8px", right: "8px", width: "22px", height: "22px", borderRadius: "9999px", background: "var(--cobalt)", color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
              </>
            ) : null}
          </button>
        ))}
      </div>
      <div style={{ flexGrow: "1" }} />
      <Link to="/welcome/consent" className="sg-btn sg-btn-primary" style={{ height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>{vals.cta}</Link>
    </div>
  );
}
