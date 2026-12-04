// Ported from design/segurinho-mockups/ClaimDetailDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './ClaimDetailDesktop.logic';
import { Sidebar } from './Sidebar';
import './ClaimDetailDesktop.css';

export function ClaimDetailDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-ClaimDetailDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <aside style={{ flex: "1 1 240px", background: "var(--surface-cloud)", borderRight: "1px solid var(--line)" }}>
        <Sidebar current="claims" />
      </aside>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", padding: "32px 40px 56px" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
            <Link to="/claims" style={{ textDecoration: "none" }}>Claims</Link>
            {" / "}
            <span aria-current="page">Water leak from upstairs</span>
          </nav>
          <section style={{ position: "relative", overflow: "hidden", marginTop: "16px", padding: "28px", borderRadius: "28px", background: "var(--cobalt)", color: "var(--on-cobalt)" }}>
            <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-160px", right: "-60px", width: "420px", height: "420px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.45", filter: "blur(80px)" }} />
            <div style={{ position: "relative", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
              <div style={{ flex: "1 1 320px", minWidth: "0" }}>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "22px", color: "var(--on-cobalt-muted)" }}>Tranquilidade home contents, SIN-2026-08841</p>
                <h1 style={{ margin: "6px 0 0", font: "700 34px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>Water leak from upstairs</h1>
              </div>
              <div className="an-up" style={{ flex: "0 1 420px", padding: "16px", borderRadius: "20px", background: "var(--surface)", color: "var(--ink)", display: "flex", alignItems: "center", gap: "14px", animationDelay: ".1s" }}>
                <span style={{ textAlign: "center", width: "52px", padding: "8px 0", borderRadius: "14px", background: "var(--cobalt-soft)", color: "var(--link)" }}>
                  <span style={{ display: "block", font: "800 24px/1 var(--font-display)" }}>5</span>
                  {' '}
                  <span style={{ display: "block", marginTop: "2px", fontSize: "11px", fontWeight: "700" }}>DEC</span>
                </span>
                <span style={{ flexGrow: "1", minWidth: "0" }}>
                  <span style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>Next</span>
                  {' '}
                  <span style={{ display: "block", fontSize: "16px", lineHeight: "22px", fontWeight: "700" }}>Assessor visit, 9:00-13:00</span>
                </span>
                <button type="button" aria-label="Add to calendar" aria-pressed={vals.calPressed} onClick={vals.toggleCal} className={vals.calClass}>{vals.calLabel}</button>
              </div>
            </div>
          </section>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))", gap: "24px", marginTop: "28px", alignItems: "start" }}>
            <div>
              <h2 style={{ margin: "0 0 16px", font: "700 20px/1.3 var(--font-display)" }}>Steps</h2>
              <ol style={{ listStyle: "none", margin: "0", padding: "0" }}>
                {vals.steps.map((s: any, _k: number) => (
                  <li key={_k} className="an-up" style={{ display: "flex", gap: "16px", animationDelay: s.delay }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                      <span className={s.pulse} style={{ width: "28px", height: "28px", borderRadius: "9999px", background: s.dot, boxShadow: s.ring, color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
                        {s.done ? (
                          <>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M5 12.5l4.5 4.5L19 7" />
                            </svg>
                          </>
                        ) : null}
                      </span>
                      <span className="an-grow" style={{ width: "2px", flexGrow: "1", minHeight: "22px", background: s.line, animationDelay: s.delay }} />
                    </div>
                    <div style={{ paddingBottom: "20px" }}>
                      <p style={{ margin: "2px 0 0", fontSize: "16px", lineHeight: "24px", fontWeight: s.weight, color: s.color }}>{s.label}</p>
                      <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>{s.date}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <details open style={{ marginTop: "4px", borderRadius: "18px", background: "var(--surface-cloud)" }}>
                <summary style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 18px", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>
                  What happened
                  <svg className="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <p style={{ margin: "0", padding: "0 18px 16px", fontSize: "15px", lineHeight: "23px", color: "var(--ink-body)" }}>
                  A pipe burst in the flat upstairs on 17 Nov. Water stained the living-room ceiling and damaged the sofa and a rug. Home in Arroios, Lisbon.
                </p>
              </details>
            </div>
            <div style={{ display: "grid", gap: "16px" }}>
              <section aria-label="Money" style={{ padding: "24px", borderRadius: "24px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }}>
                  <span style={{ fontSize: "17px", fontWeight: "700" }}>Tranquilidade pays €1,050</span>
                  <span style={{ fontSize: "15px", color: "var(--ink-muted)" }}>of €1,200</span>
                </div>
                <div aria-hidden="true" style={{ display: "flex", gap: "3px", height: "12px", marginTop: "14px", borderRadius: "9999px", overflow: "hidden", background: "var(--surface-cloud)" }}>
                  <span className="an-fill" style={{ width: "87.5%", background: "var(--cobalt)", borderRadius: "9999px 0 0 9999px" }} />
                  <span style={{ flexGrow: "1", background: "var(--line-strong)" }} />
                </div>
                <p style={{ margin: "10px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>You pay the first €100. Estimate, until the assessor confirms.</p>
              </section>
              <Link to="/ask" className="lift" style={{ display: "flex", alignItems: "center", gap: "14px", padding: "18px 20px", borderRadius: "24px", boxShadow: "inset 0 0 0 1px var(--line)", color: "var(--ink)", textDecoration: "none" }}>
                <img src="/segurinho/rita.png" alt="" aria-hidden="true" style={{ width: "52px", height: "52px", flex: "none", borderRadius: "9999px", objectFit: "cover", background: "var(--surface-cloud)" }} />
                <span style={{ flexGrow: "1", minWidth: "0" }}>
                  <span style={{ display: "block", fontSize: "16px", lineHeight: "22px", fontWeight: "700" }}>Message Rita</span>
                  {' '}
                  <span style={{ display: "block", marginTop: "2px", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>She's following your claim. Replies within hours.</span>
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
