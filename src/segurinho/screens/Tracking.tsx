// Ported from design/segurinho-mockups/Tracking.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './Tracking.logic';
import './Tracking.css';

export function Tracking() {
  const vals = useDC(Logic);
  return (
    <div className="sg-Tracking" style={{ width: "100%", minHeight: "100dvh", position: "relative", overflowX: "clip", boxSizing: "border-box", padding: "24px 20px 28px", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)", display: "flex", flexDirection: "column" }}>
      <div aria-hidden="true" style={{ position: "absolute", top: "-80px", left: "50%", marginLeft: "-180px", width: "360px", height: "360px", borderRadius: "9999px", background: "var(--cobalt)", opacity: "0.18", filter: "blur(70px)" }} />
      <div style={{ position: "relative", display: "grid", justifyItems: "center", marginTop: "24px" }}>
        <div role="img" aria-label="3 of 4 policies received" style={{ position: "relative", width: "148px", height: "148px" }}>
          <svg width="148" height="148" viewBox="0 0 148 148" aria-hidden="true">
            <circle cx="74" cy="74" r="66" fill="none" stroke="var(--cobalt-tint)" strokeWidth="12" />
            <circle className="an-ring" cx="74" cy="74" r="66" fill="none" stroke="var(--cobalt)" strokeWidth="12" strokeLinecap="round" strokeDasharray="415" strokeDashoffset="104" transform="rotate(-90 74 74)" />
          </svg>
          {' '}
          <span style={{ position: "absolute", inset: "0", display: "grid", placeItems: "center", font: "800 40px/1 var(--font-display)", letterSpacing: "-0.02em" }}>
            3
            <span style={{ font: "600 20px/1 var(--font-text)", color: "var(--ink-muted)" }}>/4</span>
          </span>
        </div>
        <h1 style={{ margin: "24px 0 0", textAlign: "center", font: "700 30px/1.2 var(--font-display)", letterSpacing: "-0.01em" }}>Your policies are loading</h1>
        <p style={{ margin: "8px 0 0", textAlign: "center", fontSize: "16px", lineHeight: "24px", color: "var(--ink-muted)" }}>We'll ping you when the last one lands.</p>
      </div>
      <ul style={{ position: "relative", listStyle: "none", margin: "32px 0 0", padding: "0", display: "grid", gap: "8px" }}>
        {vals.rows.map((r: any, _k: number) => (
          <li key={_k} className="an-up" style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", borderRadius: "16px", background: "var(--surface-cloud)", animationDelay: r.delay }}>
            <span aria-hidden="true" style={{ width: "38px", height: "38px", borderRadius: "9999px", background: "var(--surface-raised)", boxShadow: "inset 0 0 0 1px var(--line)", display: "grid", placeItems: "center", overflow: "hidden", font: "700 12px/1 var(--font-display)" }}>
              {r.hasLogo ? (
                <>
                  <img src={r.logo} alt="" style={{ width: r.logoW, height: r.logoW, objectFit: "contain" }} />
                </>
              ) : null}
              {r.noLogo ? (
                <>
                  <span style={{ width: "100%", height: "100%", background: r.phBg, color: "var(--white)", display: "grid", placeItems: "center" }}>
                    <svg width="45%" height="45%" viewBox="0 0 24 24">
                      <path d={r.phD} fill="currentColor" fillRule="evenodd" />
                    </svg>
                  </span>
                </>
              ) : null}
            </span>
            <span style={{ flexGrow: "1", minWidth: "0" }}>
              <span style={{ display: "block", fontSize: "15px", lineHeight: "21px", fontWeight: "600" }}>{r.name}</span>
              {' '}
              <span style={{ display: "block", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>{r.sub}</span>
            </span>
            {r.done ? (
              <>
                <span role="img" aria-label="Received" style={{ width: "26px", height: "26px", borderRadius: "9999px", background: "var(--cobalt)", color: "var(--on-cobalt)", display: "grid", placeItems: "center" }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
              </>
            ) : null}
            {r.waiting ? (
              <>
                <span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", fontWeight: "600", color: "var(--sky-deep)" }}>
                  <span className="an-pulse" aria-hidden="true" style={{ width: "10px", height: "10px", borderRadius: "9999px", background: "var(--sky)" }} />
                  Requested
                </span>
              </>
            ) : null}
          </li>
        ))}
      </ul>
      <p style={{ position: "relative", margin: "14px 4px 0", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>Médis doesn't share data directly, so Rita from our team asked for it today. Usually 2-3 working days.</p>
      <div style={{ flexGrow: "1" }} />
      <Link to="/" className="sg-btn sg-btn-primary" style={{ position: "relative", height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>See what's in</Link>
    </div>
  );
}
