// Ported from design/segurinho-mockups/CompareDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './CompareDesktop.logic';
import { Sidebar } from './Sidebar';
import './CompareDesktop.css';

export function CompareDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-CompareDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <aside style={{ flex: "1 1 240px", background: "var(--surface-cloud)", borderRight: "1px solid var(--line)" }}>
        <Sidebar current="policies" />
      </aside>
      <main style={{ flex: "999 1 560px", minWidth: "0", padding: "32px 48px 48px", boxSizing: "border-box" }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
          <Link to="/" style={{ textDecoration: "none" }}>Home</Link>
          {" / "}
          <Link to="/policies/open" style={{ textDecoration: "none" }}>Car insurance</Link>
          {" / Compare"}
        </nav>
        <h1 style={{ margin: "16px 0 0", font: "700 34px/1.2 var(--font-display)", letterSpacing: "-0.015em" }}>Same cover, for less</h1>
        <p style={{ margin: "8px 0 0", maxWidth: "620px", fontSize: "16px", lineHeight: "24px", color: "var(--ink-muted)" }}>At renewal, Fidelidade goes up to €510 a year. Pick an offer to see what changes.</p>
        <div role="radiogroup" aria-label="Offers" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(210px, 100%), 1fr))", gap: "14px", marginTop: "28px" }}>
          {vals.offers.map((o: any, _k: number) => (
            <button key={_k} type="button" role="radio" aria-checked={o.checked} onClick={o.pick} className="offer an-up" style={{ position: "relative", display: "flex", flexDirection: "column", gap: "14px", padding: "20px", border: "0", borderRadius: "22px", background: o.bg, boxShadow: o.ring, color: "var(--ink)", textAlign: "left", animationDelay: o.delay }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", width: "100%" }}>
                <span aria-hidden="true" style={{ width: "44px", height: "44px", borderRadius: "14px", background: o.tileBg, boxShadow: o.tileRing, color: o.tileInk, display: "grid", placeItems: "center", overflow: "hidden", font: "800 15px/1 var(--font-display)" }}>
                  {o.hasLogo ? (
                    <>
                      <img src={o.logo} alt="" style={{ width: o.logoW, height: o.logoW, objectFit: "contain" }} />
                    </>
                  ) : null}
                  {o.noLogo ? (
                    <>
                      <span style={{ width: "100%", height: "100%", background: o.phBg, color: "var(--white)", display: "grid", placeItems: "center" }}>
                        <svg width="45%" height="45%" viewBox="0 0 24 24">
                          <path d={o.phD} fill="currentColor" fillRule="evenodd" />
                        </svg>
                      </span>
                    </>
                  ) : null}
                </span>
                <span aria-hidden="true" style={{ width: "26px", height: "26px", borderRadius: "9999px", background: o.dotBg, boxShadow: o.dotRing, color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
              </div>
              <div>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "24px", fontWeight: "700" }}>{o.name}</p>
                <p style={{ margin: "2px 0 0", fontSize: "13px", lineHeight: "18px", fontWeight: "700", color: o.tagColor }}>{o.tag}</p>
              </div>
              <div>
                <p style={{ margin: "0", font: "800 30px/1 var(--font-display)", letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>
                  {o.year}
                  <span style={{ font: "500 14px/1 var(--font-text)", letterSpacing: "0", color: "var(--ink-muted)" }}>{" a year"}</span>
                </p>
                <p style={{ margin: "6px 0 0", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{o.month}{" a month"}</p>
              </div>
            </button>
          ))}
        </div>
        <section aria-labelledby="diff" style={{ marginTop: "32px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "20px", alignItems: "start" }}>
          <div>
            <h2 id="diff" style={{ margin: "0", font: "700 22px/1.3 var(--font-display)" }}>{vals.diffTitle}</h2>
            {vals.hasDiffs ? (
              <>
                <div style={{ display: "grid", gap: "10px", marginTop: "14px" }}>
                  {vals.diffs.map((d: any, _k: number) => (
                    <div key={_k} className="an-up" style={{ display: "flex", alignItems: "center", gap: "14px", padding: "14px 16px", borderRadius: "16px", background: d.bg }}>
                      <span style={{ width: "32px", height: "32px", borderRadius: "10px", background: "var(--surface)", color: d.ink, display: "grid", placeItems: "center" }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d={d.icon} />
                        </svg>
                      </span>
                      <div style={{ flexGrow: "1", minWidth: "0" }}>
                        <p style={{ margin: "0", fontSize: "15px", lineHeight: "21px", fontWeight: "700" }}>
                          <span className="sr">{d.sr}{" "}</span>
                          {d.label}
                        </p>
                        <p style={{ margin: "2px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-body)" }}>
                          {d.from}{" → "}
                          <strong>{d.to}</strong>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : null}
            <p style={{ margin: "14px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>{vals.sameLine}</p>
          </div>
          <div>
            {vals.notSwitched ? (
              <>
                <div className="an-pop" style={{ padding: "24px", borderRadius: "24px", background: "var(--ink)", color: "var(--white)" }}>
                  <p style={{ margin: "0", font: "700 20px/1.3 var(--font-display)" }}>{vals.summary}</p>
                  <p style={{ margin: "6px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--on-cobalt-muted)" }}>{vals.summarySub}</p>
                  <button type="button" onClick={vals.confirm} className="sg-btn" style={{ marginTop: "18px", width: "100%", height: "48px", justifyContent: "center", background: "var(--white)", color: "var(--ink)" }}>{vals.cta}</button>
                </div>
              </>
            ) : null}
            {vals.switched ? (
              <>
                <div className="an-pop" style={{ padding: "24px", borderRadius: "24px", background: "var(--sky-soft)" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                    <p style={{ margin: "0", font: "700 18px/1.3 var(--font-display)" }}>{vals.switchTitle}</p>
                    {vals.canUndo ? (
                      <>
                        <button type="button" onClick={vals.undo} className="sg-btn sg-btn-ghost sg-btn-sm">Undo</button>
                      </>
                    ) : null}
                  </div>
                  <ol style={{ listStyle: "none", margin: "18px 0 0", padding: "0", display: "grid", gap: "14px" }}>
                    {vals.steps.map((s: any, _k: number) => (
                      <li key={_k} style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
                        <span style={{ width: "24px", height: "24px", borderRadius: "9999px", background: s.dot, color: "var(--on-cobalt)", display: "grid", placeItems: "center", fontSize: "12px", fontWeight: "700" }}>{s.n}</span>
                        <span style={{ flexGrow: "1" }}>
                          <span style={{ display: "block", fontSize: "15px", lineHeight: "21px", fontWeight: s.weight }}>{s.t}</span>
                          {' '}
                          <span style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{s.when}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                  {vals.needSign ? (
                    <>
                      <p style={{ margin: "18px 0 0", padding: "14px", borderRadius: "16px", background: "var(--surface)", fontSize: "14px", lineHeight: "20px", color: "var(--ink-body)" }}>{vals.signText}</p>
                      <button type="button" onClick={vals.sign} className="sg-btn sg-btn-primary" style={{ marginTop: "14px", width: "100%", height: "48px", justifyContent: "center" }}>Sign and switch</button>
                    </>
                  ) : null}
                  {vals.isDone ? (
                    <>
                      <Link to="/" className="sg-btn sg-btn-secondary" style={{ marginTop: "18px", width: "100%", height: "48px", justifyContent: "center", textDecoration: "none" }}>Back to home</Link>
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
          </div>
        </section>
      </main>
    </div>
  );
}
