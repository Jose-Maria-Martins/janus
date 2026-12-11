// Ported from design/segurinho-mockups/AskDesktop.dc.html.
import { Fragment } from 'react';
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './AskDesktop.logic';
import { Logo } from '../brand';
import { Sidebar } from './Sidebar';
import './AskDesktop.css';

export function AskDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-AskDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <aside style={{ flex: "1 1 240px", background: "var(--surface-cloud)", borderRight: "1px solid var(--line)" }}>
        <Sidebar current="chat" />
      </aside>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", padding: "32px 40px 56px" }}>
        <div style={{ maxWidth: "1180px", margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", alignItems: "flex-start" }}>
            <section aria-label="Chat" style={{ flex: "999 1 520px", minWidth: "0", minHeight: "760px", display: "flex", flexDirection: "column", borderRadius: "28px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line)", overflow: "hidden" }}>
              <header style={{ position: "relative", overflow: "hidden", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px", padding: "20px 24px", background: "var(--surface-cloud)" }}>
                <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-110px", right: "-60px", width: "260px", height: "260px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.35", filter: "blur(60px)" }} />
                <Logo mark="pill" size={vals.markSize} wordmark={vals.no} />
                <div style={{ position: "relative", flexGrow: "1", minWidth: "0" }}>
                  <h1 style={{ margin: "0", font: "700 22px/1.3 var(--font-display)" }}>Ask anything</h1>
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>Answers from your 4 policies, with the clause</p>
                </div>
                <button type="button" onClick={vals.talk} className="sg-btn sg-btn-secondary sg-btn-sm" style={{ position: "relative" }}>Talk to a person</button>
              </header>
              <div style={{ flexGrow: "1", display: "flex", flexDirection: "column", gap: "16px", padding: "28px 28px 0" }}>
                <div className="an-up" style={{ display: "flex", gap: "12px", alignItems: "flex-end" }}>
                  <Logo mark="pill" size={vals.avatarSize} wordmark={vals.no} />
                  <p style={{ margin: "0", maxWidth: "520px", padding: "14px 16px", borderRadius: "22px 22px 22px 6px", background: "var(--surface-cloud)", fontSize: "16px", lineHeight: "24px" }}>Hi Aurelian. I've read your policies, small print included. Ask me anything.</p>
                </div>
                {vals.story ? (
                  <>
                    {vals.thread.map((m: any, _k: number) => (
                      <Fragment key={_k}>
                        <p className="an-q" style={{ margin: "0", alignSelf: "flex-end", maxWidth: "440px", padding: "14px 16px", borderRadius: "22px 22px 6px 22px", background: "var(--cobalt)", color: "var(--on-cobalt)", fontSize: "16px", lineHeight: "24px" }}>{m.q}</p>
                        <div className="an-a" style={{ display: "flex", gap: "12px", alignItems: "flex-end" }}>
                          <Logo mark="pill" size={vals.avatarSize} wordmark={vals.no} />
                          <div style={{ position: "relative", minWidth: "0", maxWidth: "520px", padding: "14px 16px", borderRadius: "22px 22px 22px 6px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line), 0 6px 18px rgba(11,19,43,0.06)" }}>
                            <div className="reveal">
                              {m.parts.map((p: any, _k2: number) => (
                                <Fragment key={_k2}>
                                  <p style={{ margin: `${p.mt} 0 0`, fontSize: "16px", lineHeight: "24px" }}>{p.text}</p>
                                  {' '}
                                  <Link to={p.href} className="lift" style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "8px", padding: "10px 12px", borderRadius: "14px", background: "var(--cobalt-soft)", color: "var(--ink)", textDecoration: "none" }}>
                                    <span style={{ width: "34px", height: "34px", flex: "none", borderRadius: "10px", background: "var(--cobalt)", color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
                                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d={p.d} />
                                      </svg>
                                    </span>
                                    <span style={{ flexGrow: "1", minWidth: "0" }}>
                                      <span style={{ display: "block", fontSize: "14px", lineHeight: "20px", fontWeight: "700" }}>{p.title}</span>
                                      {' '}
                                      <span style={{ display: "block", fontSize: "12px", lineHeight: "17px", color: "var(--ink-muted)" }}>{p.sub}</span>
                                    </span>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", color: "var(--link)" }}>
                                      <path d="M9 6l6 6-6 6" />
                                    </svg>
                                  </Link>
                                </Fragment>
                              ))}
                            </div>
                          </div>
                        </div>
                      </Fragment>
                    ))}
                  </>
                ) : null}
                {vals.even ? (
                  <>
                    <p className="an-q" style={{ margin: "0", alignSelf: "flex-end", maxWidth: "440px", padding: "14px 16px", borderRadius: "22px 22px 6px 22px", background: "var(--cobalt)", color: "var(--on-cobalt)", fontSize: "16px", lineHeight: "24px" }}>{vals.x.q}</p>
                    <div className="an-a" style={{ display: "flex", gap: "12px", alignItems: "flex-end" }}>
                      <Logo mark="pill" size={vals.avatarSize} wordmark={vals.no} />
                      <div style={{ position: "relative", minWidth: "120px", maxWidth: "520px", padding: "14px 16px", borderRadius: "22px 22px 22px 6px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line), 0 6px 18px rgba(11,19,43,0.06)" }}>
                        <div className="reveal">
                          <span className={vals.x.badgeClass}>{vals.x.badge}</span>
                          {' '}
                          <p style={{ margin: "8px 0 0", fontSize: "16px", lineHeight: "24px" }}>{vals.x.a}</p>
                          {vals.x.hasClause ? (
                            <>
                              <Link to={vals.x.policy} style={{ display: "flex", gap: "6px", marginTop: "12px", paddingTop: "12px", borderTop: "1px solid var(--line)", fontSize: "14px", lineHeight: "20px", textDecoration: "none" }}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginTop: "2px" }}>
                                  <path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6" />
                                </svg>
                                {vals.x.clause}
                              </Link>
                            </>
                          ) : null}
                          {vals.x.hasCta ? (
                            <>
                              <Link to={vals.x.href} className="sg-btn sg-btn-primary sg-btn-sm" style={{ marginTop: "14px", textDecoration: "none" }}>{vals.x.cta}</Link>
                            </>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}
                {vals.odd ? (
                  <>
                    <p className="an-q" style={{ margin: "0", alignSelf: "flex-end", maxWidth: "440px", padding: "14px 16px", borderRadius: "22px 22px 6px 22px", background: "var(--cobalt)", color: "var(--on-cobalt)", fontSize: "16px", lineHeight: "24px" }}>{vals.x.q}</p>
                    <div className="an-a" style={{ display: "flex", gap: "12px", alignItems: "flex-end" }}>
                      <Logo mark="pill" size={vals.avatarSize} wordmark={vals.no} />
                      <div style={{ position: "relative", minWidth: "120px", maxWidth: "520px", padding: "14px 16px", borderRadius: "22px 22px 22px 6px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line), 0 6px 18px rgba(11,19,43,0.06)" }}>
                        <span className="typing" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                        {' '}
                        <div className="reveal">
                          <span className={vals.x.badgeClass}>{vals.x.badge}</span>
                          {' '}
                          <p style={{ margin: "8px 0 0", fontSize: "16px", lineHeight: "24px" }}>{vals.x.a}</p>
                          {vals.x.hasClause ? (
                            <>
                              <Link to={vals.x.policy} style={{ display: "flex", gap: "6px", marginTop: "12px", paddingTop: "12px", borderTop: "1px solid var(--line)", fontSize: "14px", lineHeight: "20px", textDecoration: "none" }}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginTop: "2px" }}>
                                  <path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6" />
                                </svg>
                                {vals.x.clause}
                              </Link>
                            </>
                          ) : null}
                          {vals.x.hasCta ? (
                            <>
                              <Link to={vals.x.href} className="sg-btn sg-btn-primary sg-btn-sm" style={{ marginTop: "14px", textDecoration: "none" }}>{vals.x.cta}</Link>
                            </>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}
              </div>
              <div style={{ display: "grid", gap: "14px", padding: "24px 28px 28px" }}>
                <div role="group" aria-label="Suggested questions" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {vals.chips.map((c: any, _k: number) => (
                    <button key={_k} type="button" aria-pressed={c.pressed} onClick={c.pick} style={{ height: "40px", padding: "0 16px", border: "0", borderRadius: "9999px", background: c.bg, color: c.color, fontSize: "14px", fontWeight: "600", whiteSpace: "nowrap" }}>{c.label}</button>
                  ))}
                </div>
                <form onSubmit={vals.send} style={{ display: "flex", alignItems: "center", gap: "8px", margin: "0", padding: "6px 6px 6px 20px", borderRadius: "9999px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line-strong), 0 6px 18px rgba(11,19,43,0.06)" }}>
                  <label htmlFor="ask-q" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Your question</label>
                  <input id="ask-q" autoComplete="off" enterKeyHint="send" placeholder="Am I covered if…" style={{ flexGrow: "1", minWidth: "0", border: "0", background: "transparent", font: "400 16px/24px var(--font-text)", color: "var(--ink)", outline: "none" }} />
                  <button type="submit" aria-label="Send" style={{ width: "44px", height: "44px", borderRadius: "9999px", border: "0", background: "var(--cobalt)", color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 19V5M6 11l6-6 6 6" />
                    </svg>
                  </button>
                </form>
              </div>
            </section>
            <aside aria-labelledby="src" style={{ flex: "1 1 260px", minWidth: "0", padding: "24px", borderRadius: "28px", background: "var(--surface-cloud)" }}>
              <h2 id="src" style={{ margin: "0", font: "700 18px/1.3 var(--font-display)" }}>Answers come from</h2>
              <p style={{ margin: "4px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>Every answer cites the clause it comes from.</p>
              <div style={{ display: "grid", gap: "4px", margin: "16px -8px 0" }}>
                {vals.sources.map((s: any, _k: number) => (
                  <Link key={_k} to="/policies/open" className="row" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 8px", borderRadius: "14px", color: "var(--ink)", textDecoration: "none" }}>
                    <span aria-hidden="true" style={{ width: "38px", height: "38px", flex: "none", borderRadius: "9999px", background: "var(--surface-raised)", boxShadow: "inset 0 0 0 1px var(--line)", display: "grid", placeItems: "center", overflow: "hidden" }}>
                      {s.hasLogo ? (
                        <>
                          <img src={s.logo} alt="" style={{ width: s.logoW, height: s.logoW, objectFit: "contain" }} />
                        </>
                      ) : null}
                      {s.noLogo ? (
                        <>
                          <span style={{ width: "100%", height: "100%", background: s.phBg, color: "var(--white)", display: "grid", placeItems: "center" }}>
                            <svg width="45%" height="45%" viewBox="0 0 24 24">
                              <path d={s.phD} fill="currentColor" fillRule="evenodd" />
                            </svg>
                          </span>
                        </>
                      ) : null}
                    </span>
                    <span style={{ minWidth: "0" }}>
                      <span style={{ display: "block", fontSize: "15px", lineHeight: "21px", fontWeight: "700" }}>{s.name}</span>
                      {' '}
                      <span style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{s.sub}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
