// Ported from design/segurinho-mockups/ProfileDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './ProfileDesktop.logic';
import { Sidebar } from './Sidebar';
import './ProfileDesktop.css';

export function ProfileDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-ProfileDesktop" style={{ minHeight: "100vh", display: "flex", flexWrap: "wrap", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <aside style={{ flex: "1 1 240px", background: "var(--surface-cloud)", borderRight: "1px solid var(--line)" }}>
        <Sidebar current="profile" />
      </aside>
      <main style={{ flex: "999 1 560px", minWidth: "0", boxSizing: "border-box", padding: "32px 40px 56px" }}>
        <div style={{ maxWidth: "1080px", margin: "0 auto" }}>
          <section style={{ position: "relative", overflow: "hidden", padding: "28px", borderRadius: "28px", background: "var(--cobalt)", color: "var(--on-cobalt)" }}>
            <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-160px", right: "-60px", width: "420px", height: "420px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.45", filter: "blur(80px)" }} />
            <div style={{ position: "relative", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "18px", minWidth: "0" }}>
                <img src="/segurinho/me.png" alt="" aria-hidden="true" style={{ width: "76px", height: "76px", flex: "none", borderRadius: "24px", objectFit: "cover", boxShadow: "0 0 0 3px rgba(255,255,255,0.9)" }} />
                <div style={{ minWidth: "0" }}>
                  <h1 style={{ margin: "0", font: "700 30px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>Aurelian Brovot</h1>
                  <p style={{ margin: "4px 0 0", fontSize: "15px", lineHeight: "22px", color: "var(--on-cobalt-muted)" }}>Lisbon, with us since Nov 2026</p>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(110px, 1fr))", gap: "10px" }}>
                {vals.stats.map((s: any, _k: number) => (
                  <div key={_k} className="an-up" style={{ padding: "14px 16px", borderRadius: "18px", background: "rgba(255,255,255,0.14)", animationDelay: s.delay }}>
                    <p style={{ margin: "0", font: "800 24px/1 var(--font-display)", fontVariantNumeric: "tabular-nums" }}>{s.v}</p>
                    <p style={{ margin: "6px 0 0", fontSize: "13px", lineHeight: "18px", color: "var(--on-cobalt-muted)" }}>{s.k}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(380px, 100%), 1fr))", gap: "24px", marginTop: "28px", alignItems: "start" }}>
            <nav aria-labelledby="acct">
              <h2 id="acct" style={{ margin: "0 0 8px", font: "700 20px/1.3 var(--font-display)" }}>Account</h2>
              <div style={{ display: "grid", gap: "2px", margin: "0 -12px" }}>
                {vals.account.map((c: any, _k: number) => (
                  <Link key={_k} to={c.href} className="row" style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px", borderRadius: "18px", color: "var(--ink)", textDecoration: "none" }}>
                    <span style={{ width: "44px", height: "44px", flex: "none", borderRadius: "14px", background: c.tileBg, color: c.tileInk, display: "grid", placeItems: "center" }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d={c.d} />
                      </svg>
                    </span>
                    <span style={{ flexGrow: "1", minWidth: "0" }}>
                      <span style={{ display: "block", fontSize: "16px", lineHeight: "22px", fontWeight: "700" }}>{c.t}</span>
                      {' '}
                      <span style={{ display: "block", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>{c.sub}</span>
                    </span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink-subtle)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </Link>
                ))}
              </div>
            </nav>
            <div>
              <section aria-labelledby="notify" style={{ padding: "8px 20px", borderRadius: "24px", background: "var(--surface-cloud)" }}>
                <h2 id="notify" style={{ margin: "14px 0 4px", font: "700 20px/1.3 var(--font-display)" }}>Tell me about</h2>
                {vals.toggles.map((t: any, _k: number) => (
                  <div key={_k} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "14px 0", borderTop: t.border }}>
                    <span style={{ flexGrow: "1", minWidth: "0" }}>
                      <span style={{ display: "block", fontSize: "16px", lineHeight: "22px", fontWeight: "600" }}>{t.label}</span>
                      {' '}
                      <span style={{ display: "block", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>{t.sub}</span>
                    </span>
                    <button type="button" role="switch" aria-checked={t.checked} aria-label={t.label} onClick={t.flip} className="track" style={{ width: "52px", height: "32px", flex: "none", padding: "3px", border: "0", borderRadius: "9999px", background: t.track }}>
                      <span className="knob" style={{ display: "block", width: "26px", height: "26px", borderRadius: "9999px", background: "var(--white)", boxShadow: "0 1px 3px rgba(11,19,43,0.25)", transform: t.x }} />
                    </button>
                  </div>
                ))}
              </section>
              <section aria-labelledby="appicon" style={{ marginTop: "16px", padding: "8px 20px", borderRadius: "24px", background: "var(--surface-cloud)" }}>
                <h2 id="appicon" style={{ margin: "14px 0 4px", font: "700 20px/1.3 var(--font-display)" }}>App icon</h2>
                <div role="radiogroup" aria-labelledby="appicon" style={{ display: "flex", gap: "16px", padding: "10px 0 16px" }}>
                  {vals.icons.map((c: any, _k: number) => (
                    <button key={_k} type="button" role="radio" aria-checked={c.checked} onClick={c.pick} style={{ display: "grid", justifyItems: "center", gap: "8px", padding: "0", border: "0", background: "transparent", color: "var(--ink)", fontSize: "13px", fontWeight: c.weight }}>
                      <img src={c.src} alt="" width="64" height="64" style={{ display: "block", borderRadius: "14px", boxShadow: c.ring }} />
                      {c.label}
                    </button>
                  ))}
                </div>
                <p style={{ margin: "0 0 14px", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>Shown when you add segurinho to your home screen.</p>
              </section>
              {' '}
              <Link to="/welcome" className="sg-btn sg-btn-ghost sg-btn-sm" style={{ marginTop: "14px", textDecoration: "none", color: "var(--ink-muted)" }}>Restart the demo</Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
