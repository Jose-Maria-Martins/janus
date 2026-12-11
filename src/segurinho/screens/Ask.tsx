// Ported from design/segurinho-mockups/Ask.dc.html.
import { Fragment } from 'react';
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './Ask.logic';
import { Logo } from '../brand';
import { TabBar } from './TabBar';
import './Ask.css';

export function Ask() {
  const vals = useDC(Logic);
  return (
    <div className="sg-Ask" style={{ position: "relative", width: "100%", minHeight: "100dvh", overflowX: "clip", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", display: "flex", flexDirection: "column" }}>
      <header style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "center", gap: "12px", padding: "16px 16px 14px", background: "var(--surface-cloud)" }}>
        <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-90px", right: "-60px", width: "200px", height: "200px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.35", filter: "blur(50px)" }} />
        <Logo mark="pill" size={vals.markSize} wordmark={vals.no} />
        <div style={{ position: "relative", flexGrow: "1", minWidth: "0" }}>
          <h1 style={{ margin: "0", font: "700 18px/1.3 var(--font-display)" }}>Ask anything</h1>
          <p style={{ margin: "0", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>Answers from your 4 policies</p>
        </div>
        <button type="button" onClick={vals.talk} className="sg-btn sg-btn-secondary sg-btn-sm" style={{ position: "relative" }}>Talk to us</button>
      </header>
      <div style={{ flexGrow: "1", display: "flex", flexDirection: "column", gap: "14px", padding: "20px 16px 0", minHeight: "0" }}>
        <div className="an-up" style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
          <Logo mark="pill" size={vals.avatarSize} wordmark={vals.no} />
          <p style={{ margin: "0", maxWidth: "280px", padding: "12px 14px", borderRadius: "20px 20px 20px 6px", background: "var(--surface-cloud)", fontSize: "15px", lineHeight: "22px" }}>Hi Aurelian. I've read your policies, small print included. Ask me if you're covered for something.</p>
        </div>
        {vals.story ? (
          <>
            {vals.thread.map((m: any, _k: number) => (
              <Fragment key={_k}>
                <p className="an-q" style={{ margin: "0", alignSelf: "flex-end", maxWidth: "270px", padding: "12px 14px", borderRadius: "20px 20px 6px 20px", background: "var(--cobalt)", color: "var(--on-cobalt)", fontSize: "15px", lineHeight: "22px" }}>{m.q}</p>
                <div className="an-a" style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
                  <Logo mark="pill" size={vals.avatarSize} wordmark={vals.no} />
                  <div style={{ position: "relative", minWidth: "0", maxWidth: "290px", padding: "12px 14px", borderRadius: "20px 20px 20px 6px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line), 0 6px 18px rgba(11,19,43,0.06)" }}>
                    <span className="typing" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    {' '}
                    <div className="reveal">
                      {m.parts.map((p: any, _k2: number) => (
                        <Fragment key={_k2}>
                          <p style={{ margin: `${p.mt} 0 0`, fontSize: "15px", lineHeight: "22px" }}>{p.text}</p>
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
            <p className="an-q" style={{ margin: "0", alignSelf: "flex-end", maxWidth: "270px", padding: "12px 14px", borderRadius: "20px 20px 6px 20px", background: "var(--cobalt)", color: "var(--on-cobalt)", fontSize: "15px", lineHeight: "22px" }}>{vals.x.q}</p>
            <div className="an-a" style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
              <Logo mark="pill" size={vals.avatarSize} wordmark={vals.no} />
              <div style={{ position: "relative", maxWidth: "290px", padding: "12px 14px", borderRadius: "20px 20px 20px 6px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line), 0 6px 18px rgba(11,19,43,0.06)" }}>
                <span className="typing" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                {' '}
                <div className="reveal">
                  <span className={vals.x.badgeClass}>{vals.x.badge}</span>
                  {' '}
                  <p style={{ margin: "8px 0 0", fontSize: "15px", lineHeight: "22px" }}>{vals.x.a}</p>
                  {vals.x.hasClause ? (
                    <>
                      <Link to={vals.x.policy} style={{ display: "flex", gap: "6px", marginTop: "10px", paddingTop: "10px", borderTop: "1px solid var(--line)", fontSize: "13px", lineHeight: "18px", textDecoration: "none" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginTop: "2px" }}>
                          <path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6" />
                        </svg>
                        {vals.x.clause}
                      </Link>
                    </>
                  ) : null}
                  {vals.x.hasCta ? (
                    <>
                      <Link to={vals.x.href} className="sg-btn sg-btn-primary sg-btn-sm" style={{ marginTop: "12px", textDecoration: "none" }}>{vals.x.cta}</Link>
                    </>
                  ) : null}
                </div>
              </div>
            </div>
          </>
        ) : null}
        {vals.odd ? (
          <>
            <p className="an-q" style={{ margin: "0", alignSelf: "flex-end", maxWidth: "270px", padding: "12px 14px", borderRadius: "20px 20px 6px 20px", background: "var(--cobalt)", color: "var(--on-cobalt)", fontSize: "15px", lineHeight: "22px" }}>{vals.x.q}</p>
            <div className="an-a" style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
              <Logo mark="pill" size={vals.avatarSize} wordmark={vals.no} />
              <div style={{ position: "relative", maxWidth: "290px", padding: "12px 14px", borderRadius: "20px 20px 20px 6px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line), 0 6px 18px rgba(11,19,43,0.06)" }}>
                <span className="typing" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                {' '}
                <div className="reveal">
                  <span className={vals.x.badgeClass}>{vals.x.badge}</span>
                  {' '}
                  <p style={{ margin: "8px 0 0", fontSize: "15px", lineHeight: "22px" }}>{vals.x.a}</p>
                  {vals.x.hasClause ? (
                    <>
                      <Link to={vals.x.policy} style={{ display: "flex", gap: "6px", marginTop: "10px", paddingTop: "10px", borderTop: "1px solid var(--line)", fontSize: "13px", lineHeight: "18px", textDecoration: "none" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginTop: "2px" }}>
                          <path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6" />
                        </svg>
                        {vals.x.clause}
                      </Link>
                    </>
                  ) : null}
                  {vals.x.hasCta ? (
                    <>
                      <Link to={vals.x.href} className="sg-btn sg-btn-primary sg-btn-sm" style={{ marginTop: "12px", textDecoration: "none" }}>{vals.x.cta}</Link>
                    </>
                  ) : null}
                </div>
              </div>
            </div>
          </>
        ) : null}
      </div>
      <div style={{ padding: "12px 0 100px", display: "grid", gap: "12px" }}>
        <div className="chips" role="group" aria-label="Suggested questions" style={{ display: "flex", gap: "8px", overflowX: "auto", padding: "0 16px" }}>
          {vals.chips.map((c: any, _k: number) => (
            <button key={_k} type="button" aria-pressed={c.pressed} onClick={c.pick} style={{ flex: "none", height: "40px", padding: "0 14px", border: "0", borderRadius: "9999px", background: c.bg, color: c.color, boxShadow: c.ring, fontSize: "14px", fontWeight: "600", whiteSpace: "nowrap" }}>{c.label}</button>
          ))}
        </div>
        <form onSubmit={vals.send} style={{ display: "flex", alignItems: "center", gap: "8px", margin: "0 16px", padding: "6px 6px 6px 18px", borderRadius: "9999px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line-strong), 0 6px 18px rgba(11,19,43,0.06)" }}>
          <label htmlFor="ask-q" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Your question</label>
          <input id="ask-q" autoComplete="off" enterKeyHint="send" placeholder="Am I covered if…" style={{ flexGrow: "1", minWidth: "0", border: "0", background: "transparent", font: "400 16px/24px var(--font-text)", color: "var(--ink)", outline: "none" }} />
          <button type="submit" aria-label="Send" style={{ width: "44px", height: "44px", borderRadius: "9999px", border: "0", background: "var(--cobalt)", color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </button>
        </form>
      </div>
      <div style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "20" }}>
        <TabBar current="ask" />
      </div>
    </div>
  );
}
