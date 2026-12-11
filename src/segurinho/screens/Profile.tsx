// Ported from design/segurinho-mockups/Profile.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './Profile.logic';
import { TabBar } from './TabBar';
import './Profile.css';

export function Profile() {
  const vals = useDC(Logic);
  return (
    <div className="sg-Profile" style={{ position: "relative", width: "100%", minHeight: "100dvh", overflowX: "clip", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", paddingBottom: "100px" }}>
      <section style={{ position: "relative", overflow: "hidden", padding: "24px 20px 22px", borderRadius: "0 0 32px 32px", background: "var(--cobalt)", color: "var(--on-cobalt)" }}>
        <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-120px", right: "-90px", width: "280px", height: "280px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.5", filter: "blur(70px)" }} />
        <h1 style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Profile</h1>
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: "14px" }}>
          <img src="/segurinho/me.png" alt="" aria-hidden="true" style={{ width: "60px", height: "60px", flex: "none", borderRadius: "20px", objectFit: "cover", boxShadow: "0 0 0 3px rgba(255,255,255,0.9)" }} />
          <div style={{ minWidth: "0" }}>
            <p style={{ margin: "0", font: "700 22px/1.25 var(--font-display)" }}>Aurelian Brovot</p>
            <p style={{ margin: "2px 0 0", fontSize: "14px", lineHeight: "20px", color: "var(--on-cobalt-muted)" }}>Lisbon, with us since Nov 2026</p>
          </div>
        </div>
        <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "8px", marginTop: "20px" }}>
          {vals.stats.map((s: any, _k: number) => (
            <div key={_k} className="an-up" style={{ padding: "12px", borderRadius: "16px", background: "rgba(255,255,255,0.14)", animationDelay: s.delay }}>
              <p style={{ margin: "0", font: "800 20px/1 var(--font-display)", fontVariantNumeric: "tabular-nums" }}>{s.v}</p>
              <p style={{ margin: "4px 0 0", fontSize: "12px", lineHeight: "16px", color: "var(--on-cobalt-muted)" }}>{s.k}</p>
            </div>
          ))}
        </div>
      </section>
      <nav aria-label="Account" style={{ margin: "20px 16px 0" }}>
        {vals.account.map((c: any, _k: number) => (
          <Link key={_k} to={c.href} className="row" style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px", borderRadius: "16px", color: "var(--ink)", textDecoration: "none" }}>
            <span style={{ width: "40px", height: "40px", borderRadius: "12px", background: c.tileBg, color: c.tileInk, display: "grid", placeItems: "center" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={c.d} />
              </svg>
            </span>
            <span style={{ flexGrow: "1", minWidth: "0" }}>
              <span style={{ display: "block", fontSize: "15px", lineHeight: "21px", fontWeight: "700" }}>{c.t}</span>
              {' '}
              <span style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{c.sub}</span>
            </span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--ink-subtle)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </Link>
        ))}
      </nav>
      <section aria-labelledby="notify" style={{ margin: "12px 16px 0", padding: "4px 16px", borderRadius: "20px", background: "var(--surface-cloud)" }}>
        <h2 id="notify" style={{ margin: "12px 0 2px", fontSize: "13px", lineHeight: "18px", fontWeight: "700", color: "var(--ink-muted)" }}>Tell me about</h2>
        {vals.toggles.map((t: any, _k: number) => (
          <div key={_k} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 0", borderTop: t.border }}>
            <span style={{ flexGrow: "1", minWidth: "0" }}>
              <span style={{ display: "block", fontSize: "15px", lineHeight: "21px", fontWeight: "600" }}>{t.label}</span>
              {' '}
              <span style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{t.sub}</span>
            </span>
            <button type="button" role="switch" aria-checked={t.checked} aria-label={t.label} onClick={t.flip} className="track" style={{ width: "52px", height: "32px", padding: "3px", border: "0", borderRadius: "9999px", background: t.track }}>
              <span className="knob" style={{ display: "block", width: "26px", height: "26px", borderRadius: "9999px", background: "var(--white)", boxShadow: "0 1px 3px rgba(11,19,43,0.25)", transform: t.x }} />
            </button>
          </div>
        ))}
      </section>
      <section aria-labelledby="appicon" style={{ margin: "12px 16px 0", padding: "4px 16px", borderRadius: "20px", background: "var(--surface-cloud)" }}>
        <h2 id="appicon" style={{ margin: "12px 0 2px", fontSize: "13px", lineHeight: "18px", fontWeight: "700", color: "var(--ink-muted)" }}>App icon</h2>
        <div role="radiogroup" aria-labelledby="appicon" style={{ display: "flex", gap: "16px", padding: "10px 0 16px" }}>
          {vals.icons.map((c: any, _k: number) => (
            <button key={_k} type="button" role="radio" aria-checked={c.checked} onClick={c.pick} style={{ display: "grid", justifyItems: "center", gap: "8px", padding: "0", border: "0", background: "transparent", color: "var(--ink)", fontSize: "13px", fontWeight: c.weight }}>
              <img src={c.src} alt="" width="56" height="56" style={{ display: "block", borderRadius: "13px", boxShadow: c.ring }} />
              {c.label}
            </button>
          ))}
        </div>
        <p style={{ margin: "0 0 14px", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>Shown when you add segurinho to your home screen.</p>
      </section>
      <div style={{ margin: "14px 0 0", textAlign: "center" }}>
        <Link to="/welcome" className="sg-btn sg-btn-ghost sg-btn-sm" style={{ textDecoration: "none", color: "var(--ink-muted)" }}>Restart the demo</Link>
      </div>
      <div style={{ position: "fixed", left: "0", right: "0", bottom: "0", zIndex: "20" }}>
        <TabBar current="profile" />
      </div>
    </div>
  );
}
