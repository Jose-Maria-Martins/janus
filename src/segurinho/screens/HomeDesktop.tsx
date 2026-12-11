// Ported from design/segurinho-mockups/HomeDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './HomeDesktop.logic';
import { Logo } from '../brand';
import { Sidebar } from './Sidebar';
import './HomeDesktop.css';

export function HomeDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-HomeDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <aside style={{ flex: "1 1 240px", background: "var(--surface-cloud)", borderRight: "1px solid var(--line)" }}>
        <Sidebar current="home" />
      </aside>
      <div style={{ flex: "999 1 560px", minWidth: "0", display: "flex", flexWrap: "wrap" }}>
        <main style={{ flex: "999 1 520px", minWidth: "0", padding: "32px 40px 48px", boxSizing: "border-box" }}>
          <section style={{ position: "relative", overflow: "hidden", padding: "28px", borderRadius: "28px", background: "var(--cobalt)", color: "var(--on-cobalt)" }}>
            <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-160px", right: "-60px", width: "420px", height: "420px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.5", filter: "blur(80px)" }} />
            <div aria-hidden="true" className="an-glow" style={{ position: "absolute", bottom: "-200px", left: "-140px", width: "420px", height: "420px", borderRadius: "9999px", background: "var(--ink)", opacity: "0.35", filter: "blur(80px)", animationDelay: "-6s" }} />
            <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "28px", alignItems: "center" }}>
              <div className="an-up">
                <h1 style={{ margin: "0", font: "700 28px/1.2 var(--font-display)" }}>Hi, Aurelian</h1>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginTop: "28px" }}>
                  <p style={{ margin: "0", fontSize: "15px", lineHeight: "22px", color: "var(--on-cobalt-muted)" }}>{vals.totalLabel}</p>
                  <div role="group" aria-label="Show per" style={{ display: "flex", padding: "3px", borderRadius: "9999px", background: "rgba(255,255,255,0.16)" }}>
                    {vals.periods.map((p: any, _k: number) => (
                      <button key={_k} type="button" aria-pressed={p.pressed} onClick={p.pick} style={{ height: "28px", padding: "0 12px", border: "0", borderRadius: "9999px", fontSize: "13px", fontWeight: "600", background: p.bg, color: p.color }}>{p.label}</button>
                    ))}
                  </div>
                </div>
                <p style={{ margin: "6px 0 0", font: "800 64px/1 var(--font-display)", letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>{vals.total}</p>
                <p style={{ margin: "14px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--on-cobalt-muted)" }}>4 active policies with 4 insurers.</p>
              </div>
              <div>
                {vals.hasItems ? (
                  <>
                    <article className="an-pop" style={{ padding: "22px", borderRadius: "22px", background: "var(--surface)", color: "var(--ink)", boxShadow: "0 20px 48px rgba(11,19,43,0.22)", animationDelay: ".12s" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", height: "28px", padding: "0 12px 0 6px", borderRadius: "9999px", background: vals.f.chipBg, color: vals.f.chipInk, fontSize: "13px", fontWeight: "700" }}>
                          <span style={{ width: "20px", height: "20px", borderRadius: "9999px", background: vals.f.chipInk, color: "var(--white)", display: "grid", placeItems: "center" }}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d={vals.f.d} />
                            </svg>
                          </span>
                          {vals.f.kind}
                        </span>
                        <span style={{ fontSize: "13px", fontWeight: "600", color: "var(--ink-muted)" }}>{vals.counter}</span>
                      </div>
                      <p style={{ margin: "14px 0 0", font: "700 21px/1.3 var(--font-display)", letterSpacing: "-0.01em" }}>{vals.f.title}</p>
                      <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>{vals.f.why}</p>
                      <div style={{ display: "flex", gap: "8px", marginTop: "18px" }}>
                        <Link to={vals.f.href} className="sg-btn sg-btn-primary" style={{ textDecoration: "none" }}>{vals.f.action}</Link>
                        <button type="button" onClick={vals.dismiss} className="sg-btn sg-btn-secondary">{vals.f.later}</button>
                      </div>
                    </article>
                  </>
                ) : null}
                {vals.noItems ? (
                  <>
                    <div style={{ padding: "22px", borderRadius: "22px", background: "var(--surface)", color: "var(--ink)", display: "flex", gap: "14px", alignItems: "center" }}>
                      <span style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--sky)", color: "var(--on-sky)", display: "grid", placeItems: "center" }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 12.5l4.5 4.5L19 7" />
                        </svg>
                      </span>
                      <p style={{ margin: "0", flexGrow: "1", fontSize: "15px", lineHeight: "22px" }}>
                        <strong>You're all set.</strong>
                        {" We'll tell you 30 days before anything changes."}
                      </p>
                      <button type="button" onClick={vals.reset} className="sg-btn sg-btn-ghost sg-btn-sm">Undo</button>
                    </div>
                  </>
                ) : null}
              </div>
            </div>
          </section>
          <section aria-labelledby="mine-d" style={{ marginTop: "36px" }}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "12px" }}>
              <h2 id="mine-d" style={{ margin: "0", font: "700 22px/1.3 var(--font-display)" }}>Your policies</h2>
              <span style={{ fontSize: "14px", color: "var(--ink-muted)" }}>Next renewal first</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: "14px", marginTop: "14px" }}>
              {vals.policies.map((p: any, _k: number) => (
                <Link key={_k} to={p.href} className="lift an-up" style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "20px", borderRadius: "20px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line)", color: "var(--ink)", textDecoration: "none", animationDelay: p.delay }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ width: "48px", height: "48px", borderRadius: "16px", background: p.tileBg, color: p.tileInk, display: "grid", placeItems: "center" }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={p.d} />
                      </svg>
                    </span>
                    {p.hasFlag ? (
                      <>
                        <span className="sg-badge sg-badge-danger">{p.flag}</span>
                      </>
                    ) : null}
                  </div>
                  <div>
                    <p style={{ margin: "0", fontSize: "17px", lineHeight: "24px", fontWeight: "700" }}>{p.name}</p>
                    <p style={{ margin: "2px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>{p.sub}</p>
                  </div>
                  <p style={{ margin: "0", font: "700 24px/1 var(--font-display)", fontVariantNumeric: "tabular-nums" }}>
                    {p.price}
                    <span style={{ font: "500 14px/1 var(--font-text)", color: "var(--ink-muted)" }}>{" "}{vals.per}</span>
                  </p>
                </Link>
              ))}
            </div>
          </section>
          <section aria-labelledby="pay-d" style={{ marginTop: "36px" }}>
            <h2 id="pay-d" style={{ margin: "0", font: "700 22px/1.3 var(--font-display)" }}>Coming up</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, 100%), 1fr))", gap: "14px", marginTop: "14px" }}>
              {vals.payments.map((p: any, _k: number) => (
                <div key={_k} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "14px 16px", borderRadius: "16px", background: "var(--surface-cloud)" }}>
                  <span style={{ width: "48px", textAlign: "center" }}>
                    <span style={{ display: "block", font: "800 20px/1 var(--font-display)" }}>{p.day}</span>
                    {' '}
                    <span style={{ display: "block", marginTop: "2px", fontSize: "12px", fontWeight: "600", color: "var(--ink-muted)" }}>{p.month}</span>
                  </span>
                  <span style={{ flexGrow: "1", fontSize: "14px", lineHeight: "20px" }}>{p.name}</span>
                  <span style={{ fontSize: "15px", fontWeight: "700", fontVariantNumeric: "tabular-nums" }}>{p.amount}</span>
                </div>
              ))}
            </div>
          </section>
        </main>
        {vals.chatOpen ? (
          <>
            <aside id="chat" aria-label="Chat" className="an-up" style={{ flex: "1 1 320px", minWidth: "0", boxSizing: "border-box", padding: "32px 28px", display: "flex", flexDirection: "column", gap: "14px", background: "var(--surface-cloud)", borderLeft: "1px solid var(--line)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Logo mark="pill" size={vals.pillSize} wordmark={vals.no} />
                <div>
                  <p style={{ margin: "0", font: "700 17px/1.3 var(--font-display)" }}>Ask anything</p>
                  <p style={{ margin: "0", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>Answers from your policies, with the clause</p>
                </div>
                <button type="button" aria-label="Close chat" onClick={vals.closeChat} style={{ marginLeft: "auto", width: "36px", height: "36px", border: "0", borderRadius: "9999px", background: "var(--surface)", color: "var(--ink)", display: "grid", placeItems: "center" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </button>
              </div>
              <p style={{ margin: "8px 0 0", alignSelf: "flex-end", maxWidth: "280px", padding: "12px 14px", borderRadius: "18px 18px 6px 18px", background: "var(--cobalt)", color: "var(--on-cobalt)", fontSize: "15px", lineHeight: "22px" }}>{vals.a.q}</p>
              <div className="an-up" style={{ maxWidth: "300px", padding: "14px", borderRadius: "18px 18px 18px 6px", background: "var(--surface)", boxShadow: "0 4px 14px rgba(11,19,43,0.06)" }}>
                <span className={vals.a.badgeClass}>{vals.a.badge}</span>
                {' '}
                <p style={{ margin: "8px 0 0", fontSize: "15px", lineHeight: "22px" }}>{vals.a.answer}</p>
                {vals.a.hasClause ? (
                  <>
                    <Link to={vals.a.policy} style={{ display: "flex", gap: "6px", marginTop: "10px", paddingTop: "10px", borderTop: "1px solid var(--line)", fontSize: "13px", lineHeight: "18px", textDecoration: "none" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginTop: "2px" }}>
                        <path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6" />
                      </svg>
                      {vals.a.clause}
                    </Link>
                  </>
                ) : null}
              </div>
              <div style={{ flexGrow: "1" }} />
              <p style={{ margin: "0", fontSize: "13px", fontWeight: "600", color: "var(--ink-muted)" }}>Try asking</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {vals.questions.map((q: any, _k: number) => (
                  <button key={_k} type="button" aria-pressed={q.pressed} onClick={q.pick} style={{ padding: "9px 14px", border: "0", borderRadius: "9999px", background: q.bg, boxShadow: q.ring, color: q.color, fontSize: "14px", lineHeight: "20px", fontWeight: "600", textAlign: "left" }}>{q.short}</button>
                ))}
              </div>
              <form onSubmit={vals.send} style={{ display: "flex", alignItems: "center", gap: "8px", margin: "0", padding: "6px 6px 6px 16px", borderRadius: "9999px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line-strong)" }}>
                <label htmlFor="ask-d" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Your question</label>
                <input id="ask-d" autoComplete="off" enterKeyHint="send" placeholder="Am I covered if…" style={{ flexGrow: "1", minWidth: "0", border: "0", background: "transparent", font: "400 15px/22px var(--font-text)", color: "var(--ink)", outline: "none" }} />
                <button type="submit" aria-label="Send" style={{ width: "40px", height: "40px", borderRadius: "9999px", border: "0", background: "var(--cobalt)", color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 19V5M6 11l6-6 6 6" />
                  </svg>
                </button>
              </form>
            </aside>
          </>
        ) : null}
      </div>
      {vals.chatClosed ? (
        <>
          <button type="button" aria-label="Open chat" aria-controls="chat" aria-expanded="false" onClick={vals.openChat} className="lift an-pop" style={{ position: "fixed", right: "32px", bottom: "32px", zIndex: "5", padding: "10px", border: "0", borderRadius: "9999px", background: "var(--surface)", boxShadow: "0 12px 32px rgba(11,19,43,0.18), inset 0 0 0 1px var(--line)" }}>
            <Logo mark="pill" size={vals.fabSize} wordmark={vals.no} />
          </button>
        </>
      ) : null}
    </div>
  );
}
