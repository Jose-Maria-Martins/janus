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
            <section aria-label="Chat" style={{ flex: "999 1 520px", minWidth: "0", height: "calc(100vh - 88px)", minHeight: "560px", display: "flex", flexDirection: "column", borderRadius: "28px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line)", overflow: "hidden" }}>
              <header style={{ position: "relative", overflow: "hidden", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px", padding: "20px 24px", background: "var(--surface-cloud)" }}>
                <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-110px", right: "-60px", width: "260px", height: "260px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.35", filter: "blur(60px)" }} />
                <Logo mark="pill" size={vals.markSize} wordmark={vals.no} />
                <div style={{ position: "relative", flexGrow: "1", minWidth: "0" }}>
                  <h1 style={{ margin: "0", font: "700 22px/1.3 var(--font-display)" }}>Ask anything</h1>
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>Answers from your 4 policies, with the clause</p>
                </div>
                <button type="button" onClick={vals.talk} className="sg-btn sg-btn-secondary sg-btn-sm" style={{ position: "relative" }}>Talk to a person</button>
              </header>
              <div className="chat-log" style={{ position: "relative", flex: "1 1 0", display: "flex", flexDirection: "column", gap: "16px", padding: "28px 28px 0", minHeight: "0", overflowY: "auto", overscrollBehavior: "contain" }}>
                <div className="an-up" style={{ display: "flex", gap: "12px", alignItems: "flex-end" }}>
                  <Logo mark="pill" size={vals.avatarSize} wordmark={vals.no} />
                  <p style={{ margin: "0", maxWidth: "520px", padding: "14px 16px", borderRadius: "22px 22px 22px 6px", background: "var(--surface-cloud)", fontSize: "16px", lineHeight: "24px" }}>Hi Aurelian. I've read your policies, small print included. Ask me anything.</p>
                </div>
                {vals.story ? (
                  <>
                    {vals.thread.map((m: any, _k: number) => (
                      <Fragment key={_k}>
                        {m.hasText ? (
                          <>
                            <p className="an-q" style={{ margin: "0", alignSelf: "flex-end", maxWidth: "440px", padding: "14px 16px", borderRadius: "22px 22px 6px 22px", background: "var(--cobalt)", color: "var(--on-cobalt)", fontSize: "16px", lineHeight: "24px" }}>{m.q}</p>
                          </>
                        ) : null}
                        {m.photo ? (
                          <>
                            <div className="an-q" style={{ alignSelf: "flex-end", padding: "6px", borderRadius: "22px 22px 6px 22px", background: "var(--cobalt)" }}>
                              <div role="img" aria-label="Photo of the police report, no. 2026/PSP/18734" style={{ boxSizing: "border-box", width: "200px", padding: "14px", borderRadius: "16px", background: "var(--surface)", color: "var(--ink)" }}>
                                <div style={{ display: "flex", justifyContent: "space-between", gap: "8px", fontSize: "11px", lineHeight: "14px" }}>
                                  <strong>PSP Lisboa</strong>
                                  <span style={{ color: "var(--ink-muted)" }}>Auto de denúncia</span>
                                </div>
                                <div style={{ marginTop: "10px", fontSize: "11px", lineHeight: "14px", color: "var(--ink-muted)" }}>Report no.</div>
                                <div style={{ font: "700 15px/1.3 var(--font-display)" }}>2026/PSP/18734</div>
                                <div style={{ display: "grid", gap: "5px", marginTop: "10px" }}>
                                  <span style={{ height: "5px", borderRadius: "9999px", background: "var(--line)" }} />
                                  <span style={{ width: "88%", height: "5px", borderRadius: "9999px", background: "var(--line)" }} />
                                  <span style={{ width: "94%", height: "5px", borderRadius: "9999px", background: "var(--line)" }} />
                                  <span style={{ width: "56%", height: "5px", borderRadius: "9999px", background: "var(--line)" }} />
                                </div>
                              </div>
                            </div>
                          </>
                        ) : null}
                        {m.bubbles.map((b: any, _k2: number) => (
                          <div key={_k2} className="an-a" style={{ display: "flex", gap: "12px", alignItems: "flex-end", animationDelay: b.d0 }}>
                            <Logo mark="pill" size={vals.avatarSize} wordmark={vals.no} />
                            <div style={{ position: "relative", minWidth: "0", maxWidth: "520px", padding: "14px 16px", borderRadius: "22px 22px 22px 6px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line), 0 6px 18px rgba(11,19,43,0.06)" }}>
                              <span className="typing" aria-hidden="true" style={{ animationDelay: b.d1 }}>
                                <i />
                                <i />
                                <i />
                              </span>
                              {' '}
                              <div className="reveal" style={{ animationDelay: b.d2 }}>
                                {b.hasBadge ? (
                                  <>
                                    <div style={{ marginBottom: "8px" }}>
                                      <span className={b.badgeClass}>{b.badge}</span>
                                    </div>
                                  </>
                                ) : null}
                                {b.paras.map((l: any, _k3: number) => (
                                  <p key={_k3} style={{ margin: `${l.mt} 0 0`, fontSize: "16px", lineHeight: "24px" }}>
                                    {l.pre}
                                    {l.hasLink ? (
                                      <>
                                        <Link to={l.href} style={{ fontWeight: "600" }}>{l.link}</Link>
                                      </>
                                    ) : null}
                                    {l.post}
                                  </p>
                                ))}
                                {b.hasItems ? (
                                  <>
                                    <ol style={{ listStyle: "none", margin: "10px 0 0", padding: "0", display: "grid", gap: "10px" }}>
                                      {b.items.map((it: any, _k3: number) => (
                                        <li key={_k3} style={{ display: "flex", gap: "10px", fontSize: "16px", lineHeight: "24px" }}>
                                          <span aria-hidden="true" style={{ width: "22px", height: "22px", flex: "none", marginTop: "1px", borderRadius: "9999px", background: "var(--cobalt-soft)", color: "var(--link)", display: "grid", placeItems: "center", fontSize: "12px", lineHeight: "1", fontWeight: "700" }}>{it.mark}</span>
                                          <span style={{ minWidth: "0" }}>
                                            {it.hasWhen ? (
                                              <>
                                                <strong>{it.when}{": "}</strong>
                                              </>
                                            ) : null}
                                            {it.pre}
                                            {it.hasLink ? (
                                              <>
                                                <Link to={it.href} style={{ fontWeight: "600" }}>{it.link}</Link>
                                              </>
                                            ) : null}
                                            {it.post}
                                          </span>
                                        </li>
                                      ))}
                                    </ol>
                                  </>
                                ) : null}
                                {b.hasClause ? (
                                  <>
                                    <Link to={b.policy} style={{ display: "flex", gap: "6px", marginTop: "12px", paddingTop: "12px", borderTop: "1px solid var(--line)", fontSize: "14px", lineHeight: "20px", textDecoration: "none" }}>
                                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginTop: "2px" }}>
                                        <path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6" />
                                      </svg>
                                      {b.clause}
                                    </Link>
                                  </>
                                ) : null}
                                {b.hasBtn ? (
                                  <>
                                    <Link to={b.btnHref} className="sg-btn sg-btn-primary sg-btn-sm" style={{ marginTop: "12px", textDecoration: "none" }}>{b.btn}</Link>
                                  </>
                                ) : null}
                                {b.showPhoto ? (
                                  <>
                                    <button type="button" onClick={b.addPhoto} className="sg-btn sg-btn-primary sg-btn-sm" style={{ marginTop: "12px", gap: "8px" }}>
                                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M9 4h6l1.5 2.5H20a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7.5a1 1 0 0 1 1-1h3.5zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" />
                                      </svg>
                                      {" Add photo"}
                                    </button>
                                  </>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        ))}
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
