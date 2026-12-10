// Ported from design/segurinho-mockups/ConnectDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './ConnectDesktop.logic';
import { Logo } from '../brand';
import './ConnectDesktop.css';

export function ConnectDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-ConnectDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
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
          <Link to="/welcome/account" className="sg-btn sg-btn-ghost sg-btn-sm" style={{ alignSelf: "flex-start", gap: "6px", paddingLeft: "8px", textDecoration: "none" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Back
          </Link>
          <h1 style={{ margin: "32px 0 0", font: "700 40px/1.15 var(--font-display)", letterSpacing: "-0.02em" }}>How should we get your policies?</h1>
          <p style={{ margin: "12px 0 0", fontSize: "18px", lineHeight: "28px", color: "var(--ink-muted)" }}>Pick whatever works best for you. You can add more later.</p>
          <div role="radiogroup" aria-label="How to add your policies" style={{ display: "grid", gap: "12px", marginTop: "32px" }}>
            {vals.options.map((o: any, _k: number) => (
              <button key={_k} type="button" role="radio" aria-checked={o.checked} onClick={o.pick} className="opt an-up" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "20px", border: "0", borderRadius: "20px", background: o.bg, boxShadow: o.ring, textAlign: "left", color: "var(--ink)", animationDelay: o.delay }}>
                <span style={{ width: "56px", height: "56px", flex: "none", borderRadius: "16px", background: o.tileBg, color: o.tileInk, display: "grid", placeItems: "center" }}>
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d={o.d} />
                  </svg>
                </span>
                <span style={{ flexGrow: "1", minWidth: "0" }}>
                  <span style={{ display: "block", fontSize: "18px", lineHeight: "26px", fontWeight: "700" }}>{o.title}</span>
                  {' '}
                  <span style={{ display: "block", marginTop: "2px", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>{o.sub}</span>
                </span>
                <span aria-hidden="true" style={{ width: "24px", height: "24px", flex: "none", borderRadius: "9999px", boxShadow: o.radio, display: "grid", placeItems: "center" }}>
                  <span style={{ width: "12px", height: "12px", borderRadius: "9999px", background: o.dot }} />
                </span>
              </button>
            ))}
          </div>
          {vals.isUpload ? (
            <>
              <div className="an-up" style={{ marginTop: "16px", padding: "16px", borderRadius: "20px", background: "var(--surface-cloud)" }}>
                {vals.noFiles ? (
                  <>
                    <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>
                      PDFs or photos of your policies or the letters your insurers send. We read them to find your policies and what they cover.
                    </p>
                    <button type="button" onClick={vals.useSamples} className="sg-btn sg-btn-ghost sg-btn-sm" style={{ marginTop: "8px", paddingLeft: "0" }}>No files at hand? Use sample files</button>
                  </>
                ) : null}
                {vals.hasFiles ? (
                  <>
                    <ul aria-live="polite" style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gap: "12px" }}>
                      {vals.files.map((f: any, _k: number) => (
                        <li key={_k} className="an-up" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <span style={{ width: "36px", height: "36px", flex: "none", borderRadius: "12px", background: f.tileBg, color: f.tileInk, display: "grid", placeItems: "center" }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d={f.d} />
                            </svg>
                          </span>
                          <span style={{ flexGrow: "1", minWidth: "0" }}>
                            <span style={{ display: "block", fontSize: "15px", lineHeight: "21px", fontWeight: "600", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{f.name}</span>
                            {' '}
                            <span style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: f.statusInk }}>{f.status}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </div>
            </>
          ) : null}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px", marginTop: "32px" }}>
            {vals.showPick ? (
              <>
                <label className="sg-btn sg-btn-primary" style={{ position: "relative", minWidth: "220px", height: "52px", justifyContent: "center", fontSize: "16px", cursor: "pointer" }}>
                  Choose files
                  <input type="file" multiple accept="application/pdf,image/*" onChange={vals.pickFiles} style={{ position: "absolute", width: "1px", height: "1px", opacity: "0", overflow: "hidden" }} />
                </label>
              </>
            ) : null}
            {vals.reading ? (
              <>
                <button type="button" disabled className="sg-btn sg-btn-primary" style={{ minWidth: "220px", height: "52px", justifyContent: "center", fontSize: "16px" }}>Reading your files…</button>
              </>
            ) : null}
            {vals.allRead ? (
              <>
                <Link to="/welcome/consent" className="sg-btn sg-btn-primary" style={{ minWidth: "220px", height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>{vals.doneLabel}</Link>
                {' '}
                <label className="sg-btn sg-btn-ghost" style={{ position: "relative", justifyContent: "center", cursor: "pointer" }}>
                  Add more files
                  <input type="file" multiple accept="application/pdf,image/*" onChange={vals.pickFiles} style={{ position: "absolute", width: "1px", height: "1px", opacity: "0", overflow: "hidden" }} />
                </label>
              </>
            ) : null}
            {vals.notUpload ? (
              <>
                <Link to="/welcome/insurers" className="sg-btn sg-btn-primary" style={{ minWidth: "220px", height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>{vals.cta}</Link>
              </>
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}
