// Ported from design/segurinho-mockups/InsurersDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './InsurersDesktop.logic';
import { Logo } from '../brand';
import './InsurersDesktop.css';

export function InsurersDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-InsurersDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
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
        <div style={{ flexGrow: "1", width: "100%", maxWidth: "640px", margin: "0 auto", display: "flex", flexDirection: "column", justifyContent: "center", padding: "24px 0" }}>
          <Link to="/welcome/connect" className="sg-btn sg-btn-ghost sg-btn-sm" style={{ alignSelf: "flex-start", gap: "6px", paddingLeft: "8px", textDecoration: "none" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Back
          </Link>
          <h1 style={{ margin: "32px 0 0", font: "700 40px/1.15 var(--font-display)", letterSpacing: "-0.02em" }}>Who are you insured with?</h1>
          <p style={{ margin: "12px 0 0", fontSize: "18px", lineHeight: "28px", color: "var(--ink-muted)" }}>Tick every insurer that sends you letters or charges your card.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "12px", marginTop: "32px" }}>
            {vals.insurers.map((i: any, _k: number) => (
              <button key={_k} type="button" aria-pressed={i.pressed} onClick={i.flip} className="tile an-pop" style={{ position: "relative", display: "grid", justifyItems: "center", gap: "10px", padding: "22px 8px 18px", border: "0", borderRadius: "20px", background: i.bg, boxShadow: i.ring, color: "var(--ink)", animationDelay: i.delay }}>
                <span aria-hidden="true" style={{ width: "52px", height: "52px", flex: "none", borderRadius: "9999px", background: "var(--surface-raised)", boxShadow: "inset 0 0 0 1px var(--line), 0 2px 6px rgba(11,19,43,0.06)", display: "grid", placeItems: "center", overflow: "hidden" }}>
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
                <span style={{ fontSize: "14px", lineHeight: "20px", fontWeight: "600" }}>{i.name}</span>
                {i.on ? (
                  <>
                    <span aria-hidden="true" className="an-tick" style={{ position: "absolute", top: "10px", right: "10px", width: "24px", height: "24px", borderRadius: "9999px", background: "var(--cobalt)", color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                    </span>
                  </>
                ) : null}
              </button>
            ))}
          </div>
          <Link to="/welcome/consent" className="sg-btn sg-btn-primary" style={{ alignSelf: "flex-start", minWidth: "260px", height: "52px", marginTop: "32px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>{vals.cta}</Link>
        </div>
      </main>
    </div>
  );
}
