// Ported from design/segurinho-mockups/ClaimsDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './ClaimsDesktop.logic';
import { Sidebar } from './Sidebar';
import './ClaimsDesktop.css';

export function ClaimsDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-ClaimsDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <aside style={{ flex: "1 1 240px", background: "var(--surface-cloud)", borderRight: "1px solid var(--line)" }}>
        <Sidebar current="claims" />
      </aside>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", padding: "32px 40px 56px" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
          <h1 style={{ margin: "0", font: "700 34px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>Claims</h1>
          <p style={{ margin: "8px 0 0", fontSize: "17px", lineHeight: "26px", color: "var(--ink-muted)" }}>With any insurer. We follow every step for you.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))", gap: "20px", marginTop: "28px", alignItems: "start" }}>
            <Link to="/claims/open#window" className="lift an-up" style={{ position: "relative", overflow: "hidden", display: "block", padding: "28px", borderRadius: "28px", background: "var(--cobalt)", color: "var(--on-cobalt)", textDecoration: "none", boxShadow: "0 16px 40px rgba(37,99,235,0.28)" }}>
              <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-130px", right: "-80px", width: "320px", height: "320px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.5", filter: "blur(70px)" }} />
              <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "14px", fontWeight: "700", color: "var(--on-cobalt-muted)" }}>Open, step 2 of 4</span>
                <span style={{ fontSize: "14px", color: "var(--on-cobalt-muted)" }}>Fidelidade</span>
              </div>
              <p style={{ position: "relative", margin: "12px 0 0", font: "700 28px/1.25 var(--font-display)" }}>Smashed car window</p>
              <div aria-hidden="true" style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "8px", alignItems: "center", marginTop: "24px" }}>
                <span className="an-fill" style={{ height: "8px", borderRadius: "9999px", background: "var(--white)", animationDelay: ".2s" }} />
                <span style={{ position: "relative", height: "8px", borderRadius: "9999px", background: "rgba(255,255,255,0.3)" }}>
                  <span className="an-pulse" style={{ position: "absolute", left: "0", top: "-4px", width: "16px", height: "16px", borderRadius: "9999px", background: "var(--white)" }} />
                </span>
                <span style={{ height: "8px", borderRadius: "9999px", background: "rgba(255,255,255,0.3)" }} />
                <span style={{ height: "8px", borderRadius: "9999px", background: "rgba(255,255,255,0.3)" }} />
              </div>
              <div aria-hidden="true" style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "8px", marginTop: "8px", fontSize: "12px", lineHeight: "16px", color: "var(--on-cobalt-muted)" }}>
                <span>Reported</span>
                <span style={{ color: "var(--on-cobalt)", fontWeight: "700" }}>Scan documents</span>
                <span>Sent to Fidelidade</span>
                <span>Fixed and paid</span>
              </div>
              <div style={{ position: "relative", display: "flex", alignItems: "center", gap: "14px", marginTop: "24px", padding: "14px 16px", borderRadius: "18px", background: "rgba(255,255,255,0.14)" }}>
                <span style={{ textAlign: "center", width: "44px" }}>
                  <span style={{ display: "block", font: "800 22px/1 var(--font-display)" }}>{vals.day}</span>
                  {' '}
                  <span style={{ display: "block", marginTop: "2px", fontSize: "11px", fontWeight: "700", color: "var(--on-cobalt-muted)" }}>{vals.mon}</span>
                </span>
                <span style={{ flexGrow: "1", fontSize: "15px", lineHeight: "22px" }}>
                  <strong>Your turn:</strong>
                  {" scan the police report"}
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </div>
            </Link>
            <div style={{ display: "grid", gap: "20px" }}>
              <Link to="/claims/new" className="lift an-up" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "22px", borderRadius: "24px", background: "var(--surface)", boxShadow: "inset 0 0 0 1.5px var(--line-strong)", color: "var(--ink)", textDecoration: "none", animationDelay: ".08s" }}>
                <span style={{ width: "52px", height: "52px", flex: "none", borderRadius: "16px", background: "var(--cobalt-soft)", color: "var(--link)", display: "grid", placeItems: "center" }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
                <span style={{ flexGrow: "1" }}>
                  <span style={{ display: "block", fontSize: "18px", lineHeight: "24px", fontWeight: "700" }}>Report something</span>
                  {' '}
                  <span style={{ display: "block", marginTop: "2px", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>We check if it's covered before you start</span>
                </span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </Link>
              <section aria-labelledby="open">
                <h2 id="open" style={{ margin: "0 0 12px", font: "700 20px/1.3 var(--font-display)" }}>Open</h2>
                <div style={{ display: "grid", gap: "10px" }}>
                  {vals.open.map((c: any, _k: number) => (
                    <Link key={_k} to={c.href} className="lift an-up" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px 18px", borderRadius: "22px", background: "var(--surface-cloud)", color: "var(--ink)", textDecoration: "none", animationDelay: c.delay }}>
                      <span style={{ width: "48px", height: "48px", flex: "none", borderRadius: "14px", background: c.tileBg, color: c.tileInk, display: "grid", placeItems: "center" }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d={c.d} />
                        </svg>
                      </span>
                      <span style={{ flexGrow: "1", minWidth: "0" }}>
                        <span style={{ display: "block", fontSize: "16px", lineHeight: "1.4", fontWeight: "700" }}>{c.title}</span>
                        {' '}
                        <span style={{ display: "block", marginTop: "2px", fontSize: "14px", lineHeight: "1.4", color: "var(--ink-muted)" }}>{c.sub}</span>
                      </span>
                      <span className={c.badgeClass} style={{ flex: "none" }}>{c.badge}</span>
                    </Link>
                  ))}
                </div>
              </section>
              <section aria-labelledby="closed">
                <h2 id="closed" style={{ margin: "0 0 12px", font: "700 20px/1.3 var(--font-display)" }}>Closed</h2>
                <div style={{ display: "grid", gap: "10px" }}>
                  {vals.closed.map((c: any, _k: number) => (
                    <Link key={_k} to={c.href} className="lift an-up" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "16px 18px", borderRadius: "22px", background: "var(--surface-cloud)", color: "var(--ink)", textDecoration: "none", animationDelay: c.delay }}>
                      <span style={{ width: "48px", height: "48px", flex: "none", borderRadius: "14px", background: c.tileBg, color: c.tileInk, display: "grid", placeItems: "center" }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d={c.d} />
                        </svg>
                      </span>
                      <span style={{ flexGrow: "1", minWidth: "0" }}>
                        <span style={{ display: "block", fontSize: "16px", lineHeight: "1.4", fontWeight: "700" }}>{c.title}</span>
                        {' '}
                        <span style={{ display: "block", marginTop: "2px", fontSize: "14px", lineHeight: "1.4", color: "var(--ink-muted)" }}>{c.sub}</span>
                      </span>
                      <span className={c.badgeClass} style={{ flex: "none" }}>{c.badge}</span>
                    </Link>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
