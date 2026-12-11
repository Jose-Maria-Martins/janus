// Ported from design/segurinho-mockups/Welcome.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './Welcome.logic';
import { Logo } from '../brand';
import './Welcome.css';

export function Welcome() {
  const vals = useDC(Logic);
  return (
    <div className="sg-Welcome" style={{ width: "100%", minHeight: "100dvh", position: "relative", overflowX: "clip", boxSizing: "border-box", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-128px", left: "-96px", width: "384px", height: "384px", borderRadius: "9999px", background: "var(--cobalt)", opacity: "0.28", filter: "blur(64px)" }} />
      <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "256px", right: "-128px", width: "320px", height: "320px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.35", filter: "blur(64px)", animationDelay: "-3s" }} />
      <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "448px", left: "-80px", width: "256px", height: "256px", borderRadius: "9999px", background: "var(--cobalt-tint)", opacity: "0.9", filter: "blur(64px)", animationDelay: "-6s" }} />
      <header style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 20px 0" }}>
        <Logo mark="wrap" size={vals.logoSize} />
        <Link to="/welcome/login" style={{ fontSize: "15px", fontWeight: "600", textDecoration: "none" }}>Log in</Link>
      </header>
      <section style={{ position: "relative", padding: "0 20px 28px" }}>
        <h1 style={{ position: "relative", height: "88px", margin: "40px 0 0", font: "700 36px/1.2 var(--font-display)", letterSpacing: "-0.02em" }}>
          <span style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Your insurance, without the drama.</span>
          {' '}
          <span aria-hidden="true" className="an-q" style={{ animationDelay: "0s" }}>When does my car insurance renew?</span>
          {' '}
          <span aria-hidden="true" className="an-q" style={{ animationDelay: "2.6s" }}>Am I paying too much?</span>
          {' '}
          <span aria-hidden="true" className="an-q" style={{ animationDelay: "5.2s" }}>What am I actually covered for?</span>
          {' '}
          <span aria-hidden="true" className="an-q" style={{ animationDelay: "7.8s" }}>Where's my claim at?</span>
        </h1>
        <p style={{ margin: "12px 0 0", fontSize: "18px", lineHeight: "27px", color: "var(--ink-muted)" }}>
          Insurance,&nbsp;
          <strong style={{ color: "var(--ink)" }}>made simple.</strong>
        </p>
        <div style={{ position: "relative", height: "312px", marginTop: "32px" }}>
          <div className="an-pop" style={{ position: "absolute", top: "0", left: "0", width: "78%", animationDelay: "0s" }}>
            <div className="an-float" style={{ padding: "16px", borderRadius: "16px", background: "rgba(255,255,255,0.72)", backdropFilter: "blur(22px) saturate(190%)", WebkitBackdropFilter: "blur(22px) saturate(190%)", boxShadow: "inset 0 1px 0.5px rgba(255,255,255,0.9), inset 0 0 0 1px rgba(11,19,43,0.06), 0 12px 32px rgba(11,19,43,0.12)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ width: "40px", height: "40px", borderRadius: "9999px", background: "var(--cobalt-soft)", color: "var(--link)", display: "grid", placeItems: "center" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 5h14v15H5zM5 10h14M9 3v4M15 3v4M12 13v3l2 1" />
                  </svg>
                </span>
                <div>
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>Car insurance renews in</p>
                  <p style={{ margin: "0", font: "700 24px/1.2 var(--font-display)", fontVariantNumeric: "tabular-nums" }}>30 days</p>
                </div>
              </div>
              <div style={{ height: "6px", marginTop: "12px", borderRadius: "9999px", background: "var(--cobalt-tint)", overflow: "hidden" }}>
                <div className="an-fill" style={{ width: "92%", height: "6px", borderRadius: "9999px", background: "var(--cobalt)" }} />
              </div>
            </div>
          </div>
          <div className="an-pop" style={{ position: "absolute", top: "92px", right: "0", width: "76%", animationDelay: "0.15s" }}>
            <div className="an-float" style={{ padding: "16px", borderRadius: "16px", background: "rgba(255,255,255,0.72)", backdropFilter: "blur(22px) saturate(190%)", WebkitBackdropFilter: "blur(22px) saturate(190%)", boxShadow: "inset 0 1px 0.5px rgba(255,255,255,0.9), inset 0 0 0 1px rgba(11,19,43,0.06), 0 12px 32px rgba(11,19,43,0.12)", animationDelay: "0.6s" }}>
              <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>Same cover, cheaper</p>
              <p style={{ margin: "0", font: "700 24px/1.2 var(--font-display)", color: "var(--success-ink)", fontVariantNumeric: "tabular-nums" }}>Save €78</p>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "8px" }}>
                <div aria-hidden="true" style={{ display: "flex" }}>
                  <span title="Ageas" style={{ width: "26px", height: "26px", borderRadius: "9999px", background: "var(--white)", boxShadow: "0 0 0 2px var(--surface), inset 0 0 0 1px var(--line)", overflow: "hidden", display: "grid", placeItems: "center" }}>
                    <img src="/segurinho/img/0b754a2022.png" alt="" style={{ width: "78%", height: "78%", objectFit: "contain" }} />
                  </span>
                  <span title="Allianz" style={{ marginLeft: "-8px", width: "26px", height: "26px", borderRadius: "9999px", background: "var(--white)", boxShadow: "0 0 0 2px var(--surface)", overflow: "hidden", display: "grid", placeItems: "center" }}>
                    <img src="/segurinho/img/f9811e77c6.png" alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  </span>
                  <span title="Tranquilidade" style={{ marginLeft: "-8px", width: "26px", height: "26px", borderRadius: "9999px", background: "var(--white)", boxShadow: "0 0 0 2px var(--surface), inset 0 0 0 1px var(--line)", overflow: "hidden", display: "grid", placeItems: "center" }}>
                    <img src="/segurinho/img/757e6428f7.png" alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  </span>
                  <span title="Fidelidade (placeholder logo)" style={{ marginLeft: "-8px", width: "26px", height: "26px", borderRadius: "9999px", background: "var(--success-ink)", color: "var(--white)", boxShadow: "0 0 0 2px var(--surface)", display: "grid", placeItems: "center" }}>
                    <svg width="12" height="12" viewBox="0 0 24 24">
                      <path d="M12 3l9 9-9 9-9-9z" fill="currentColor" />
                    </svg>
                  </span>
                </div>
                <span style={{ fontSize: "12px", lineHeight: "16px", color: "var(--ink-muted)" }}>a year with Ageas</span>
              </div>
            </div>
          </div>
          <div className="an-pop" style={{ position: "absolute", bottom: "0", left: "4%", width: "62%", animationDelay: "0.3s" }}>
            <div className="an-float" style={{ padding: "16px", borderRadius: "16px", background: "rgba(255,255,255,0.72)", backdropFilter: "blur(22px) saturate(190%)", WebkitBackdropFilter: "blur(22px) saturate(190%)", boxShadow: "inset 0 1px 0.5px rgba(255,255,255,0.9), inset 0 0 0 1px rgba(11,19,43,0.06), 0 12px 32px rgba(11,19,43,0.12)", animationDelay: "1.2s" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ width: "36px", height: "36px", borderRadius: "9999px", background: "var(--sky)", color: "var(--on-sky)", display: "grid", placeItems: "center" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
                <div style={{ minWidth: "0" }}>
                  <p style={{ margin: "0", fontSize: "14px", lineHeight: "20px", fontWeight: "600" }}>Claim approved</p>
                  <p style={{ margin: "0", fontSize: "12px", lineHeight: "16px", color: "var(--ink-muted)" }}>Paid out in 6 days</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="an-up" style={{ position: "relative", marginTop: "32px", animationDelay: "0.4s" }}>
          <Link to="/welcome/account" className="sg-btn sg-btn-primary" style={{ width: "100%", boxSizing: "border-box", height: "52px", justifyContent: "center", fontSize: "16px", textDecoration: "none" }}>Get started</Link>
          {' '}
          <p style={{ margin: "0", padding: "12px 0 0", textAlign: "center", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>
            <br />
          </p>
        </div>
        <ul style={{ listStyle: "none", margin: "32px 0 0", padding: "0", display: "grid", gap: "12px" }}>
          {vals.pains.map((p: any, _k: number) => (
            <li key={_k} className="an-up" style={{ display: "flex", alignItems: "center", gap: "16px", padding: "14px 16px", borderRadius: "16px", background: "rgba(248,250,252,0.8)", animationDelay: p.delay }}>
              <span style={{ width: "40px", height: "40px", borderRadius: "9999px", background: "var(--cobalt-soft)", color: "var(--link)", display: "grid", placeItems: "center" }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={p.d} />
                </svg>
              </span>
              <span style={{ minWidth: "0" }}>
                <span style={{ display: "block", fontSize: "16px", lineHeight: "22px", fontWeight: "600" }}>{p.title}</span>
                {' '}
                <span style={{ display: "block", fontSize: "14px", lineHeight: "20px", color: "var(--ink-muted)" }}>{p.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
