// Ported from design/segurinho-mockups/TrackingDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './TrackingDesktop.logic';
import { Logo } from '../brand';
import './TrackingDesktop.css';

export function TrackingDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-TrackingDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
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
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "28px" }}>
            <div role="img" aria-label="3 of 4 policies received" style={{ position: "relative", width: "148px", height: "148px", flex: "none" }}>
              <svg width="148" height="148" viewBox="0 0 148 148" aria-hidden="true">
                <circle cx="74" cy="74" r="66" fill="none" stroke="var(--cobalt-tint)" strokeWidth="12" />
                <circle className="an-ring" cx="74" cy="74" r="66" fill="none" stroke="var(--cobalt)" strokeWidth="12" strokeLinecap="round" strokeDasharray="415" strokeDashoffset="104" transform="rotate(-90 74 74)" />
              </svg>
              {' '}
              <span style={{ position: "absolute", inset: "0", display: "grid", placeItems: "center", font: "800 40px/1 var(--font-display)", letterSpacing: "-0.02em" }}>
                3
                <span style={{ font: "600 20px/1 var(--font-text)", color: "var(--ink-muted)" }}>/4</span>
              </span>
            </div>
            <div style={{ flex: "1 1 260px", minWidth: "0" }}>
              <h1 style={{ margin: "0", font: "700 40px/1.15 var(--font-display)", letterSpacing: "-0.02em" }}>Your policies are loading</h1>
              <p style={{ margin: "10px 0 0", fontSize: "18px", lineHeight: "28px", color: "var(--ink-muted)" }}>We'll ping you when the last one lands.</p>
            </div>
          </div>
          <ul style={{ listStyle: "none", margin: "36px 0 0", padding: "0", display: "grid", gap: "10px" }}>
            {vals.rows.map((r: any, _k: number) => (
              <li key={_k} className="an-up" style={{ display: "flex", alignItems: "center", gap: "14px", padding: "14px 16px", borderRadius: "18px", background: "var(--surface-cloud)", animationDelay: r.delay }}>
                <span aria-hidden="true" style={{ width: "42px", height: "42px", flex: "none", borderRadius: "9999px", background: "var(--surface-raised)", boxShadow: "inset 0 0 0 1px var(--line)", display: "grid", placeItems: "center", overflow: "hidden" }}>
                  {r.hasLogo ? (
                    <>
                      <img src={r.logo} alt="" style={{ width: r.logoW, height: r.logoW, objectFit: "contain" }} />
                    </>
                  ) : null}
                  {r.noLogo ? (
                    <>
                      <span style={{ width: "100%", height: "100%", background: r.phBg, color: "var(--white)", display: "grid", placeItems: "center" }}>
                        <svg width="45%" height="45%" viewBox="0 0 24 24">
                          <path d={r.phD} fill="currentColor" fillRule="evenodd" />
                        </svg>
                      </span>
                    </>
                  ) : null}
                </span>
                <span style={{ flexGrow: "1", minWidth: "0" }}>
                  <span style={{ display: "block", fontSize: "16px", lineHeight: "22px", fontWeight: "600" }}>{r.name}</span>
                  {' '}
                  <span style={{ display: "block", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>{r.sub}</span>
                </span>
                {r.done ? (
                  <>
                    <span role="img" aria-label="Received" style={{ width: "28px", height: "28px", borderRadius: "9999px", background: "var(--cobalt)", color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                    </span>
                  </>
                ) : null}
                {r.waiting ? (
                  <>
                    <span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", fontWeight: "600", color: "var(--sky-deep)" }}>
                      <span className="an-pulse" aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "9999px", background: "var(--sky)" }} />
                      Requested
                    </span>
                  </>
                ) : null}
              </li>
            ))}
          </ul>
          <p style={{ margin: "14px 4px 0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>Médis doesn't share data directly, so Rita from our team asked for it today. Usually 2-3 working days.</p>
          <Link to="/" className="sg-btn sg-btn-primary" style={{ alignSelf: "flex-start", minWidth: "220px", height: "52px", marginTop: "32px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Start exploring</Link>
        </div>
      </main>
    </div>
  );
}
