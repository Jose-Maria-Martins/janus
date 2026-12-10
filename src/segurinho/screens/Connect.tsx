// Ported from design/segurinho-mockups/Connect.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './Connect.logic';
import './Connect.css';

export function Connect() {
  const vals = useDC(Logic);
  return (
    <div className="sg-Connect" style={{ width: "100%", minHeight: "100dvh", overflowX: "clip", boxSizing: "border-box", padding: "16px 20px 28px", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", display: "flex", flexDirection: "column" }}>
      <header style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <Link to="/welcome/account" aria-label="Back" style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--surface-cloud)", color: "var(--ink)", display: "grid", placeItems: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </Link>
        <div role="progressbar" aria-label="Step 2 of 4" aria-valuenow={2} aria-valuemin={1} aria-valuemax={4} style={{ flexGrow: "1", height: "6px", borderRadius: "9999px", background: "var(--cobalt-tint)" }}>
          <div style={{ width: "50%", height: "6px", borderRadius: "9999px", background: "var(--cobalt)" }} />
        </div>
      </header>
      <h1 style={{ margin: "28px 0 0", font: "700 32px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>How should we get your policies?</h1>
      <p style={{ margin: "10px 0 0", fontSize: "16px", lineHeight: "24px", color: "var(--ink-muted)" }}>Pick whatever works best for you. You can add more later.</p>
      <div role="radiogroup" aria-label="How to add your policies" style={{ display: "grid", gap: "12px", marginTop: "28px" }}>
        {vals.options.map((o: any, _k: number) => (
          <button key={_k} type="button" role="radio" aria-checked={o.checked} onClick={o.pick} className="opt an-up" style={{ display: "flex", alignItems: "center", gap: "14px", padding: "18px 16px", border: "0", borderRadius: "20px", background: o.bg, boxShadow: o.ring, textAlign: "left", color: "var(--ink)", animationDelay: o.delay }}>
            <span style={{ width: "52px", height: "52px", borderRadius: "16px", background: o.tileBg, color: o.tileInk, display: "grid", placeItems: "center" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={o.d} />
              </svg>
            </span>
            <span style={{ flexGrow: "1", minWidth: "0" }}>
              <span style={{ display: "block", fontSize: "17px", lineHeight: "24px", fontWeight: "700" }}>{o.title}</span>
              {' '}
              <span style={{ display: "block", marginTop: "2px", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>{o.sub}</span>
            </span>
            <span aria-hidden="true" style={{ width: "24px", height: "24px", borderRadius: "9999px", boxShadow: o.radio, display: "grid", placeItems: "center" }}>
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
      <div style={{ flexGrow: "1", minHeight: "24px" }} />
      <div style={{ display: "grid", gap: "6px" }}>
        {vals.showPick ? (
          <>
            <label className="sg-btn sg-btn-primary" style={{ position: "relative", height: "52px", justifyContent: "center", fontSize: "16px", cursor: "pointer" }}>
              Choose files
              <input type="file" multiple accept="application/pdf,image/*" onChange={vals.pickFiles} style={{ position: "absolute", width: "1px", height: "1px", opacity: "0", overflow: "hidden" }} />
            </label>
          </>
        ) : null}
        {vals.reading ? (
          <>
            <button type="button" disabled className="sg-btn sg-btn-primary" style={{ height: "52px", justifyContent: "center", fontSize: "16px" }}>Reading your files…</button>
          </>
        ) : null}
        {vals.allRead ? (
          <>
            <Link to="/welcome/consent" className="sg-btn sg-btn-primary" style={{ height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>{vals.doneLabel}</Link>
            {' '}
            <label className="sg-btn sg-btn-ghost" style={{ position: "relative", justifyContent: "center", cursor: "pointer" }}>
              Add more files
              <input type="file" multiple accept="application/pdf,image/*" onChange={vals.pickFiles} style={{ position: "absolute", width: "1px", height: "1px", opacity: "0", overflow: "hidden" }} />
            </label>
          </>
        ) : null}
        {vals.notUpload ? (
          <>
            <Link to="/welcome/insurers" className="sg-btn sg-btn-primary" style={{ height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>{vals.cta}</Link>
          </>
        ) : null}
      </div>
    </div>
  );
}
