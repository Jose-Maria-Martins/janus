// Ported from design/segurinho-mockups/PolicyDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './PolicyDesktop.logic';
import { Logo } from '../brand';
import { Sidebar } from './Sidebar';
import './PolicyDesktop.css';

export function PolicyDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-PolicyDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <aside style={{ flex: "1 1 240px", background: "var(--surface-cloud)", borderRight: "1px solid var(--line)" }}>
        <Sidebar current="policies" />
      </aside>
      <div style={{ flex: "999 1 560px", minWidth: "0", display: "flex", flexWrap: "wrap" }}>
        <main style={{ flex: "999 1 520px", minWidth: "0", padding: "32px 40px 48px", boxSizing: "border-box" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
            <Link to="/policies" style={{ textDecoration: "none" }}>Policies</Link>
            {" / "}{vals.pol.title}
          </nav>
          <section style={{ position: "relative", overflow: "hidden", marginTop: "16px", padding: "28px", borderRadius: "28px", background: "var(--cobalt)", color: "var(--on-cobalt)" }}>
            <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-180px", right: "-80px", width: "420px", height: "420px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.45", filter: "blur(80px)" }} />
            <div style={{ position: "relative", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "20px" }}>
              <span aria-hidden="true" style={{ width: "60px", height: "60px", borderRadius: "20px", background: vals.pol.tileBg, color: "var(--white)", boxShadow: "0 0 0 2px rgba(255,255,255,0.9)", display: "grid", placeItems: "center", overflow: "hidden" }}>
                {vals.pol.hasLogo ? (
                  <>
                    <img src={vals.pol.logo} alt="" style={{ width: "80%", height: "80%", objectFit: "contain" }} />
                  </>
                ) : null}
                {vals.pol.noLogo ? (
                  <>
                    <svg width="45%" height="45%" viewBox="0 0 24 24">
                      <path d={vals.pol.phD} fill="currentColor" />
                    </svg>
                  </>
                ) : null}
              </span>
              <div style={{ flex: "1 1 240px", minWidth: "0" }}>
                <h1 style={{ margin: "0", font: "700 30px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>{vals.pol.title}</h1>
                <p style={{ margin: "4px 0 0", fontSize: "15px", lineHeight: "22px", color: "var(--on-cobalt-muted)" }}>{vals.pol.subLong}</p>
              </div>
              <div>
                <p style={{ margin: "0", font: "800 40px/1 var(--font-display)", letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums" }}>
                  {vals.pol.price}
                  <span style={{ font: "500 16px/1 var(--font-text)", letterSpacing: "0", color: "var(--on-cobalt-muted)" }}>{" a month"}</span>
                </p>
              </div>
            </div>
            <div style={{ position: "relative", marginTop: "24px", padding: "18px 20px", borderRadius: "20px", background: "var(--surface)", color: "var(--ink)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "16px" }}>
              <div style={{ flex: "1 1 280px", minWidth: "0" }}>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "24px", fontWeight: "700" }}>{vals.pol.renewTitle}</p>
                <p style={{ margin: "2px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>{vals.pol.renewTextLong}</p>
                <div aria-hidden="true" style={{ marginTop: "12px", height: "6px", borderRadius: "9999px", background: "var(--surface-cloud)", overflow: "hidden" }}>
                  <div className="an-fill" style={{ width: vals.pol.bar, height: "100%", borderRadius: "9999px", background: "var(--cobalt)" }} />
                </div>
                <p style={{ margin: "6px 0 0", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{vals.pol.left}</p>
              </div>
              {vals.pol.hasCompare ? (
                <>
                  <Link to={vals.pol.ctaHref} className="sg-btn sg-btn-primary" style={{ textDecoration: "none" }}>{vals.pol.cta}</Link>
                </>
              ) : null}
            </div>
          </section>
          <section aria-label="Cover" style={{ marginTop: "32px" }}>
            <div role="tablist" aria-label="Cover" style={{ display: "inline-flex", padding: "4px", borderRadius: "9999px", background: "var(--surface-cloud)" }}>
              {vals.tabs.map((t: any, _k: number) => (
                <button key={_k} type="button" role="tab" aria-selected={t.sel} onClick={t.pick} className="tab" style={{ height: "40px", padding: "0 18px", border: "0", borderRadius: "9999px", background: t.bg, color: t.color, boxShadow: t.shadow, fontSize: "15px", fontWeight: "600" }}>{t.label}</button>
              ))}
            </div>
            <div role="tabpanel" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "12px", marginTop: "16px" }}>
              {vals.items.map((c: any, _k: number) => (
                <div key={_k} className="an-up" style={{ display: "flex", gap: "14px", padding: "18px", borderRadius: "20px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line)", animationDelay: c.delay }}>
                  <span style={{ width: "36px", height: "36px", borderRadius: "12px", background: c.tileBg, color: c.tileInk, display: "grid", placeItems: "center" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d={c.d} />
                    </svg>
                  </span>
                  <div style={{ minWidth: "0" }}>
                    <p style={{ margin: "0", fontSize: "16px", lineHeight: "22px", fontWeight: "700" }}>{c.t}</p>
                    <p style={{ margin: "4px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-body)" }}>{c.plain}</p>
                    {' '}
                    <span style={{ display: "inline-block", marginTop: "6px", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{c.clause}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
          <details style={{ marginTop: "24px", borderRadius: "20px", background: "var(--surface-cloud)" }}>
            <summary style={{ padding: "16px 20px", fontSize: "15px", fontWeight: "600", cursor: "pointer" }}>Policy details</summary>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(180px, 100%), 1fr))", gap: "16px", padding: "0 20px 20px" }}>
              {vals.details.map((d: any, _k: number) => (
                <div key={_k}>
                  <p style={{ margin: "0", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{d.k}</p>
                  <p style={{ margin: "2px 0 0", fontSize: "15px", lineHeight: "21px", fontWeight: "600" }}>{d.v}</p>
                </div>
              ))}
            </div>
          </details>
        </main>
        <aside aria-label="Ask about this policy" style={{ flex: "1 1 320px", minWidth: "0", boxSizing: "border-box", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "14px", background: "var(--surface-cloud)", borderLeft: "1px solid var(--line)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Logo mark="pill" size={vals.pillSize} wordmark={vals.no} />
            <div>
              <p style={{ margin: "0", font: "700 17px/1.3 var(--font-display)" }}>{vals.pol.askTitle}</p>
              <p style={{ margin: "0", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>Answers come with the clause</p>
            </div>
          </div>
          <p style={{ margin: "8px 0 0", alignSelf: "flex-end", maxWidth: "280px", padding: "12px 14px", borderRadius: "18px 18px 6px 18px", background: "var(--cobalt)", color: "var(--on-cobalt)", fontSize: "15px", lineHeight: "22px" }}>{vals.a.q}</p>
          <div className="an-up" style={{ maxWidth: "300px", padding: "14px", borderRadius: "18px 18px 18px 6px", background: "var(--surface)", boxShadow: "0 4px 14px rgba(11,19,43,0.06)" }}>
            <span className={vals.a.badgeClass}>{vals.a.badge}</span>
            {' '}
            <p style={{ margin: "8px 0 0", fontSize: "15px", lineHeight: "22px" }}>{vals.a.answer}</p>
            <p style={{ margin: "10px 0 0", paddingTop: "10px", borderTop: "1px solid var(--line)", display: "flex", gap: "6px", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginTop: "2px" }}>
                <path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6" />
              </svg>
              {vals.a.clause}
            </p>
          </div>
          <div style={{ flexGrow: "1" }} />
          <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", color: "var(--ink-muted)" }}>Try asking</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {vals.questions.map((q: any, _k: number) => (
              <button key={_k} type="button" aria-pressed={q.pressed} onClick={q.pick} style={{ padding: "9px 14px", border: "0", borderRadius: "9999px", background: q.bg, boxShadow: q.ring, color: q.color, fontSize: "14px", lineHeight: "20px", fontWeight: "600", textAlign: "left" }}>{q.short}</button>
            ))}
          </div>
          <Link to="/claims/new" className="sg-btn sg-btn-secondary" style={{ justifyContent: "center", textDecoration: "none" }}>Report a claim</Link>
        </aside>
      </div>
    </div>
  );
}
