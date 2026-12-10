// Ported from design/segurinho-mockups/ReportCoveredDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './ReportCoveredDesktop.logic';
import { Sidebar } from './Sidebar';
import './ReportCoveredDesktop.css';

export function ReportCoveredDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-ReportCoveredDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <aside style={{ flex: "1 1 240px", background: "var(--surface-cloud)", borderRight: "1px solid var(--line)" }}>
        <Sidebar current="claims" />
      </aside>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", padding: "32px 40px 56px" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
          <nav aria-label="Breadcrumb" style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
            <Link to="/claims" style={{ textDecoration: "none" }}>Claims</Link>
            {" / "}
            <span aria-current="page">Report something</span>
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", maxWidth: "520px", marginTop: "16px" }}>
            {vals.notStep1 ? (
              <>
                <button type="button" onClick={vals.back} className="sg-btn sg-btn-ghost sg-btn-sm">Back</button>
              </>
            ) : null}
            <span style={{ fontSize: "13px", fontWeight: "600", color: "var(--ink-muted)", whiteSpace: "nowrap" }}>{vals.stepLabel}</span>
            <div role="progressbar" aria-label={vals.stepLabel} aria-valuenow={vals.stepN} aria-valuemin={1} aria-valuemax={4} style={{ flexGrow: "1", height: "6px", borderRadius: "9999px", background: "var(--cobalt-tint)" }}>
              <div className="an-fill" style={{ width: vals.bar, height: "6px", borderRadius: "9999px", background: "var(--cobalt)", transition: "width .3s" }} />
            </div>
          </div>
          {vals.isStep1 ? (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))", gap: "40px", marginTop: "36px", alignItems: "start" }}>
                <div>
                  <h1 className="an-up" style={{ margin: "0", font: "700 44px/1.1 var(--font-display)", letterSpacing: "-0.025em" }}>What happened?</h1>
                  <p className="an-up" style={{ margin: "12px 0 0", maxWidth: "480px", fontSize: "18px", lineHeight: "28px", color: "var(--ink-muted)", animationDelay: ".05s" }}>We'll check your policies and tell you what's covered, before you send anything.</p>
                  <div role="radiogroup" aria-label="What happened" style={{ display: "grid", gap: "10px", marginTop: "20px" }}>
                    {vals.kinds.map((k: any, _k: number) => (
                      <button key={_k} type="button" role="radio" aria-checked={k.checked} onClick={k.pick} className="tick an-up" style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "64px", padding: "10px 14px", border: "0", borderRadius: "16px", background: k.bg, boxShadow: k.ring, color: "var(--ink)", textAlign: "left", animationDelay: k.delay }}>
                        <span style={{ width: "36px", height: "36px", flex: "none", borderRadius: "12px", background: k.tileBg, color: k.tileInk, display: "grid", placeItems: "center" }}>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d={k.d} />
                          </svg>
                        </span>
                        <span style={{ flexGrow: "1", minWidth: "0" }}>
                          <span style={{ display: "block", fontSize: "15px", lineHeight: "21px", fontWeight: "700" }}>{k.label}</span>
                          {' '}
                          <span style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{k.sub}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                <section className="an-up" style={{ padding: "28px", borderRadius: "28px", background: "var(--surface-cloud)", animationDelay: ".2s" }}>
                  <p style={{ margin: "0", fontSize: "15px", lineHeight: "22px", fontWeight: "700" }}>When did it happen?</p>
                  <div role="radiogroup" aria-label="When did it happen" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "10px" }}>
                    {vals.whens.map((w: any, _k: number) => (
                      <button key={_k} type="button" role="radio" aria-checked={w.checked} onClick={w.pick} style={{ padding: "9px 14px", border: "0", borderRadius: "9999px", background: w.bg, boxShadow: w.ring, color: w.color, fontSize: "14px", lineHeight: "20px", fontWeight: "600" }}>{w.label}</button>
                    ))}
                  </div>
                  <label htmlFor="rp-note-d" style={{ display: "block", marginTop: "22px", fontSize: "15px", lineHeight: "22px", fontWeight: "700" }}>
                    {"Tell us more "}
                    <span style={{ fontWeight: "400", color: "var(--ink-muted)" }}>(optional)</span>
                  </label>
                  <textarea id="rp-note-d" placeholder="What happened, where, and what got damaged" style={{ boxSizing: "border-box", width: "100%", height: "96px", marginTop: "8px", padding: "12px 14px", border: "0", borderRadius: "16px", background: "var(--surface)", boxShadow: "inset 0 0 0 1px var(--line)", color: "var(--ink)", font: "inherit", fontSize: "16px", lineHeight: "22px", resize: "none" }} />
                  <button type="button" onClick={vals.next} disabled={vals.cantNext} className="sg-btn sg-btn-primary" style={{ marginTop: "24px", width: "100%", height: "52px", justifyContent: "center", fontSize: "16px" }}>{vals.nextLabel}</button>
                </section>
              </div>
            </>
          ) : null}
          {vals.isStep2 ? (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))", gap: "40px", marginTop: "36px", alignItems: "start" }}>
                <div>
                  <div style={{ position: "relative", width: "88px", height: "88px" }}>
                    <span aria-hidden="true" className="an-ring" style={{ position: "absolute", inset: "0", borderRadius: "9999px", background: vals.iconBg }} />
                    {' '}
                    <span className="an-pop" style={{ position: "absolute", inset: "0", borderRadius: "9999px", background: vals.iconBg, color: vals.iconInk, display: "grid", placeItems: "center" }}>
                      <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path className="an-draw" d={vals.iconD} />
                      </svg>
                    </span>
                  </div>
                  <h1 className="an-up" style={{ margin: "28px 0 0", font: "700 52px/1.08 var(--font-display)", letterSpacing: "-0.025em", animationDelay: ".25s" }}>{vals.title}</h1>
                  <p className="an-up" style={{ margin: "14px 0 0", maxWidth: "480px", fontSize: "18px", lineHeight: "28px", color: "var(--ink-muted)", animationDelay: ".32s" }}>{vals.text}</p>
                  {vals.hasTiles ? (
                    <>
                      <div className="an-up" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px", maxWidth: "480px", marginTop: "28px", animationDelay: ".4s" }}>
                        {vals.tiles.map((t: any, _k: number) => (
                          <div key={_k} style={{ padding: "18px", borderRadius: "20px", background: t.bg }}>
                            <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", color: t.ink, fontWeight: "600" }}>{t.k}</p>
                            <p style={{ margin: "6px 0 0", font: "800 30px/1 var(--font-display)", fontVariantNumeric: "tabular-nums", overflowWrap: "anywhere" }}>{t.v}</p>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : null}
                  {vals.hasClause ? (
                    <>
                      <Link to={vals.policy} style={{ display: "inline-flex", gap: "6px", marginTop: "14px", fontSize: "14px", lineHeight: "20px", textDecoration: "none" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginTop: "2px" }}>
                          <path d="M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6" />
                        </svg>
                        {vals.clause}
                      </Link>
                    </>
                  ) : null}
                </div>
                <section className="an-up" style={{ padding: "28px", borderRadius: "28px", background: "var(--surface-cloud)", animationDelay: ".45s" }}>
                  {vals.hasTodo ? (
                    <>
                      <fieldset style={{ margin: "0 0 24px", padding: "0", border: "0" }}>
                        <legend style={{ padding: "0", font: "700 20px/1.3 var(--font-display)" }}>Before you continue</legend>
                        <p style={{ margin: "6px 0 0", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>Two quick things that make the claim go faster.</p>
                        <div style={{ display: "grid", gap: "10px", marginTop: "18px" }}>
                          {vals.todo.map((t: any, _k: number) => (
                            <button key={_k} type="button" role="checkbox" aria-checked={t.checked} onClick={t.flip} className="tick" style={{ display: "flex", alignItems: "center", gap: "12px", minHeight: "52px", padding: "10px 14px", border: "0", borderRadius: "16px", background: t.bg, boxShadow: t.ring, color: "var(--ink)", textAlign: "left", fontSize: "15px", lineHeight: "21px" }}>
                              <span style={{ width: "24px", height: "24px", flex: "none", borderRadius: "8px", background: t.boxBg, boxShadow: t.boxRing, color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M5 12.5l4.5 4.5L19 7" />
                                </svg>
                              </span>
                              {t.label}
                            </button>
                          ))}
                        </div>
                      </fieldset>
                    </>
                  ) : null}
                  {vals.ctaTalk ? (
                    <>
                      <p style={{ margin: "0 0 18px", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>Tell Rita what happened in the chat. She'll find the right policy with you.</p>
                    </>
                  ) : null}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {vals.ctaLink ? (
                      <>
                        <Link to={vals.claimHref} className="sg-btn sg-btn-primary" style={{ height: "52px", padding: "0px 28px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Continue</Link>
                      </>
                    ) : null}
                    {vals.ctaSend ? (
                      <>
                        <button type="button" onClick={vals.send} className="sg-btn sg-btn-primary" style={{ height: "52px", padding: "0px 28px", justifyContent: "center", fontSize: "16px" }}>{vals.sendLabel}</button>
                      </>
                    ) : null}
                    {vals.ctaTalk ? (
                      <>
                        <Link to="/ask" className="sg-btn sg-btn-primary" style={{ height: "52px", padding: "0px 28px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Talk to a person</Link>
                      </>
                    ) : null}
                    {vals.notTalk ? (
                      <>
                        <Link to="/ask" className="sg-btn sg-btn-ghost" style={{ height: "52px", textDecoration: "none" }}>Talk to a person</Link>
                      </>
                    ) : null}
                  </div>
                </section>
              </div>
            </>
          ) : null}
          {vals.isStep3 ? (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(400px, 100%), 1fr))", gap: "40px", marginTop: "36px", alignItems: "start" }}>
                <div>
                  <div style={{ position: "relative", width: "88px", height: "88px" }}>
                    <span aria-hidden="true" className="an-ring" style={{ position: "absolute", inset: "0", borderRadius: "9999px", background: "var(--sky)" }} />
                    {' '}
                    <span className="an-pop" style={{ position: "absolute", inset: "0", borderRadius: "9999px", background: "var(--sky)", color: "var(--on-sky)", display: "grid", placeItems: "center" }}>
                      <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path className="an-draw" d="M5 12.5l4.5 4.5L19 7" />
                      </svg>
                    </span>
                  </div>
                  <h1 className="an-up" style={{ margin: "28px 0 0", font: "700 52px/1.08 var(--font-display)", letterSpacing: "-0.025em", animationDelay: ".25s" }}>{vals.sentTitle}</h1>
                  <p className="an-up" style={{ margin: "14px 0 0", maxWidth: "480px", fontSize: "18px", lineHeight: "28px", color: "var(--ink-muted)", animationDelay: ".32s" }}>We'll tell you here when they reply. It usually takes 3 working days.</p>
                </div>
                <section className="an-up" style={{ padding: "28px", borderRadius: "28px", background: "var(--surface-cloud)", animationDelay: ".45s" }}>
                  <p style={{ margin: "0 0 14px", font: "700 20px/1.3 var(--font-display)" }}>What you told us</p>
                  <div style={{ padding: "4px 16px", borderRadius: "18px", background: "var(--surface)" }}>
                    {vals.summary.map((s: any, _k: number) => (
                      <div key={_k} style={{ display: "flex", justifyContent: "space-between", gap: "12px", padding: "12px 0", borderTop: s.border, fontSize: "14px", lineHeight: "20px" }}>
                        <span style={{ color: "var(--ink-muted)" }}>{s.k}</span>
                        <span style={{ fontWeight: "600", textAlign: "right" }}>{s.v}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "24px" }}>
                    <Link to="/" className="sg-btn sg-btn-primary" style={{ height: "52px", padding: "0px 28px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Back to home</Link>
                    <Link to="/ask" className="sg-btn sg-btn-ghost" style={{ height: "52px", textDecoration: "none" }}>Ask a question</Link>
                  </div>
                </section>
              </div>
            </>
          ) : null}
        </div>
      </main>
    </div>
  );
}
