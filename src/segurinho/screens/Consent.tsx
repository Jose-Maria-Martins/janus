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
      <details style={{ marginTop: "16px", borderRadius: "16px", background: "var(--surface-cloud)" }}>
        <summary style={{ padding: "14px 16px", fontSize: "15px", fontWeight: "600", cursor: "pointer" }}>Read the full agreement</summary>
        <div style={{ display: "grid", gap: "12px", padding: "0 16px 16px" }}>
          {vals.clauses.map((c: any, _k: number) => (
            <div key={_k}>
              <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", fontWeight: "700" }}>{c.n}</p>
              <p style={{ margin: "2px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-body)" }}>{c.text}</p>
            </div>
          ))}
        </div>
      </details>
      <div style={{ marginTop: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          <p id="sign-label" style={{ margin: "0", fontSize: "15px", lineHeight: "22px", fontWeight: "700" }}>Your signature</p>
          <button type="button" onClick={vals.clearPad} className="sg-btn sg-btn-ghost sg-btn-sm">Clear</button>
        </div>
        <canvas id="sign-pad" width="680" height="240" aria-labelledby="sign-label" onPointerDown={vals.padDown} onPointerMove={vals.padMove} onPointerUp={vals.padUp} onPointerLeave={vals.padUp} style={{ display: "block", width: "100%", height: "140px", marginTop: "8px", borderRadius: "16px", background: "var(--surface)", boxShadow: "inset 0 0 0 1.5px var(--line-strong)", color: "var(--ink)", touchAction: "none", cursor: "crosshair" }} />
        <p style={{ margin: "6px 0 0", fontSize: "13px", lineHeight: "18px", color: vals.padHintInk }}>{vals.padHint}</p>
        <button type="button" role="checkbox" aria-checked={vals.agreeChecked} onClick={vals.flipAgree} className="tick" style={{ display: "flex", alignItems: "center", gap: "12px", width: "100%", marginTop: "14px", padding: "0", border: "0", background: "transparent", color: "var(--ink)", textAlign: "left", fontSize: "15px", lineHeight: "21px" }}>
          <span style={{ width: "24px", height: "24px", flex: "none", borderRadius: "8px", background: vals.agreeBg, boxShadow: vals.agreeRing, color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7" />
            </svg>
          </span>
          I've read the agreement and I agree to it
        </button>
      </div>
      <div style={{ flexGrow: "1" }} />
      <div style={{ display: "grid", gap: "6px", marginTop: "24px" }}>
        {vals.canSend ? (
          <>
            <Link to="/welcome/arriving" className="sg-btn sg-btn-primary" style={{ height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Sign and send</Link>
          </>
        ) : null}
        {vals.cantSend ? (
          <>
            <button type="button" disabled className="sg-btn sg-btn-primary" style={{ height: "52px", justifyContent: "center", fontSize: "16px" }}>Sign and send</button>
          </>
        ) : null}
        <Link to="/welcome/arriving" className="sg-btn sg-btn-ghost" style={{ justifyContent: "center", textDecoration: "none" }}>Use Chave Móvel Digital instead</Link>
      </div>
      <p style={{ margin: "4px 0 0", textAlign: "center", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{vals.sendNote}</p>
    </div>
  );
}
