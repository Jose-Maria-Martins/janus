// Ported from design/segurinho-mockups/ConsentDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './ConsentDesktop.logic';
import { Logo } from '../brand';
import './ConsentDesktop.css';

export function ConsentDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-ConsentDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <aside style={{ position: "relative", overflow: "hidden", flex: "1 1 340px", boxSizing: "border-box", padding: "32px 32px 28px", background: "var(--surface-cloud)", display: "flex", flexDirection: "column", gap: "40px" }}>
        <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-140px", left: "-120px", width: "380px", height: "380px", borderRadius: "9999px", background: "var(--cobalt)", opacity: "0.16", filter: "blur(70px)" }} />
        <div aria-hidden="true" className="an-glow" style={{ position: "absolute", bottom: "-120px", right: "-120px", width: "340px", height: "340px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.25", filter: "blur(70px)", animationDelay: "-6s" }} />
        <Link to="/welcome" aria-label="Segurinho" style={{ position: "relative", alignSelf: "flex-start", textDecoration: "none" }}>
          <Logo mark="wrap" size={vals.logoSize} />
        </Link>
        <ol aria-label="Setup steps" style={{ position: "relative", listStyle: "none", margin: "auto 0", padding: "0", display: "grid", gap: "6px" }}>
          {vals.steps.map((s: any, _k: number) => (
            <li key={_k} aria-current={s.current} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 14px", borderRadius: "18px", background: s.bg, boxShadow: s.shadow }}>
              <span style={{ width: "32px", height: "32px", flex: "none", borderRadius: "9999px", background: s.dot, boxShadow: s.ring, color: s.dotInk, display: "grid", placeItems: "center", font: "700 14px/1 var(--font-display)" }}>
                {s.done ? (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7" />
                    </svg>
                  </>
                ) : null}
                {s.notDone ? (
                  <>
                    {s.n}
                  </>
                ) : null}
              </span>
              <span style={{ minWidth: "0" }}>
                <span style={{ display: "block", fontSize: "15px", lineHeight: "21px", fontWeight: s.weight, color: s.color }}>{s.label}</span>
              </span>
            </li>
          ))}
        </ol>
      </aside>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", padding: "32px 48px 48px", display: "flex", flexDirection: "column" }}>
        <div style={{ flexGrow: "1", width: "100%", maxWidth: "560px", margin: "0 auto", display: "flex", flexDirection: "column", justifyContent: "center", padding: "24px 0" }}>
          <Link to="/welcome/insurers" className="sg-btn sg-btn-ghost sg-btn-sm" style={{ alignSelf: "flex-start", gap: "6px", paddingLeft: "8px", textDecoration: "none" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Back
          </Link>
          <h1 style={{ margin: "32px 0 0", font: "700 40px/1.15 var(--font-display)", letterSpacing: "-0.02em" }}>Can we have a word with your insurers?</h1>
          <p style={{ margin: "12px 0 0", fontSize: "18px", lineHeight: "28px", color: "var(--ink-muted)" }}>The broker agreement, in plain words:</p>
          <ul style={{ listStyle: "none", margin: "28px 0 0", padding: "0", display: "grid", gap: "20px" }}>
            {vals.can.map((c: any, _k: number) => (
              <li key={_k} className="an-up" style={{ display: "flex", gap: "16px", alignItems: "flex-start", animationDelay: c.delay }}>
                <span style={{ width: "44px", height: "44px", flex: "none", borderRadius: "14px", background: "var(--cobalt-soft)", color: "var(--link)", display: "grid", placeItems: "center" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={c.d} />
                  </svg>
                </span>
                <span>
                  <span style={{ display: "block", fontSize: "17px", lineHeight: "24px", fontWeight: "700" }}>{c.title}</span>
                  {' '}
                  <span style={{ display: "block", marginTop: "2px", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>{c.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="an-up" style={{ marginTop: "28px", padding: "20px 22px", borderRadius: "20px", background: "var(--ink)", color: "var(--white)", animationDelay: "0.3s" }}>
            <p style={{ margin: "0", font: "700 18px/1.35 var(--font-display)" }}>We never buy, switch or cancel anything without your yes.</p>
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
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", marginTop: "24px" }}>
            {vals.canSend ? (
              <>
                <Link to="/welcome/arriving" className="sg-btn sg-btn-primary" style={{ height: "52px", padding: "0 28px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Sign and send</Link>
              </>
            ) : null}
            {vals.cantSend ? (
              <>
                <button type="button" disabled className="sg-btn sg-btn-primary" style={{ height: "52px", padding: "0 28px", justifyContent: "center", fontSize: "16px" }}>Sign and send</button>
              </>
            ) : null}
            <Link to="/welcome/arriving" className="sg-btn sg-btn-ghost" style={{ height: "52px", textDecoration: "none" }}>Use Chave Móvel Digital instead</Link>
          </div>
          <p style={{ margin: "10px 0 0", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{vals.sendNote}</p>
        </div>
      </main>
    </div>
  );
}
