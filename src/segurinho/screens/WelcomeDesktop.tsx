// Ported from design/segurinho-mockups/WelcomeDesktop.dc.html.
import { Link } from 'react-router';
import { useDC } from '../dc';
import { Logic } from './WelcomeDesktop.logic';
import { Logo } from '../brand';
import './WelcomeDesktop.css';

export function WelcomeDesktop() {
  const vals = useDC(Logic);
  return (
    <div className="sg-WelcomeDesktop" style={{ position: "relative", overflow: "hidden", minHeight: "100vh", background: "var(--surface)", color: "var(--ink)", fontFamily: "var(--font-text)" }}>
      <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "-200px", left: "-160px", width: "620px", height: "620px", borderRadius: "9999px", background: "var(--cobalt)", opacity: "0.22", filter: "blur(90px)" }} />
      <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "120px", right: "-180px", width: "560px", height: "560px", borderRadius: "9999px", background: "var(--sky)", opacity: "0.32", filter: "blur(90px)", animationDelay: "-4s" }} />
      <div aria-hidden="true" className="an-glow" style={{ position: "absolute", top: "560px", left: "30%", width: "420px", height: "420px", borderRadius: "9999px", background: "var(--cobalt-tint)", opacity: "0.9", filter: "blur(90px)", animationDelay: "-8s" }} />
      <header style={{ position: "relative", maxWidth: "1200px", margin: "0 auto", boxSizing: "border-box", padding: "24px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
        <Logo mark="wrap" size={vals.logoSize} />
        <nav aria-label="Account" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Link to="/welcome/login" className="sg-btn sg-btn-ghost" style={{ textDecoration: "none" }}>Log in</Link>
          <Link to="/welcome/account" className="sg-btn sg-btn-secondary" style={{ textDecoration: "none" }}>Get started</Link>
        </nav>
      </header>
      <main style={{ position: "relative", maxWidth: "1200px", margin: "0 auto", boxSizing: "border-box", padding: "48px 32px 80px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(460px, 100%), 1fr))", gap: "56px", alignItems: "center" }}>
          <div>
            <h1 className="q-h" style={{ position: "relative", margin: "0", font: "700 clamp(36px, 4.4vw, 58px)/1.12 var(--font-display)", letterSpacing: "-0.025em" }}>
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
            <p style={{ margin: "20px 0 0", maxWidth: "480px", fontSize: "20px", lineHeight: "30px", color: "var(--ink-muted)" }}>
              Insurance, made
              <strong style={{ color: "var(--ink)" }}>&nbsp;simple.</strong>
            </p>
            <div className="an-up" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", marginTop: "36px", animationDelay: ".4s" }}>
              <Link to="/welcome/account" className="sg-btn sg-btn-primary" style={{ height: "56px", padding: "0 32px", justifyContent: "center", fontSize: "17px", textDecoration: "none" }}>Get started</Link>
              <Link to="/" className="sg-btn sg-btn-ghost" style={{ height: "56px", textDecoration: "none" }}>I already have an account</Link>
            </div>
          </div>
          <div aria-hidden="true" style={{ position: "relative", height: "440px" }}>
            <div className="an-pop" style={{ position: "absolute", top: "0", left: "0", width: "64%", animationDelay: "0s" }}>
              <div className="an-float" style={{ padding: "22px", borderRadius: "22px", background: "rgba(255,255,255,0.72)", backdropFilter: "blur(22px) saturate(190%)", WebkitBackdropFilter: "blur(22px) saturate(190%)", boxShadow: "inset 0 1px 0.5px rgba(255,255,255,0.9), inset 0 0 0 1px rgba(11,19,43,0.06), 0 16px 40px rgba(11,19,43,0.12)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <span style={{ width: "48px", height: "48px", borderRadius: "9999px", background: "var(--cobalt-soft)", color: "var(--link)", display: "grid", placeItems: "center" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 5h14v15H5zM5 10h14M9 3v4M15 3v4M12 13v3l2 1" />
                    </svg>
                  </span>
                  <div>
                    <p style={{ margin: "0", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>Car insurance renews in</p>
                    <p style={{ margin: "0", font: "700 30px/1.2 var(--font-display)", fontVariantNumeric: "tabular-nums" }}>30 days</p>
                  </div>
                </div>
                <div style={{ height: "8px", marginTop: "16px", borderRadius: "9999px", background: "var(--cobalt-tint)", overflow: "hidden" }}>
                  <div className="an-fill" style={{ width: "92%", height: "8px", borderRadius: "9999px", background: "var(--cobalt)" }} />
                </div>
              </div>
            </div>
            <div className="an-pop" style={{ position: "absolute", top: "130px", right: "0", width: "60%", animationDelay: "0.15s" }}>
              <div className="an-float" style={{ padding: "22px", borderRadius: "22px", background: "rgba(255,255,255,0.72)", backdropFilter: "blur(22px) saturate(190%)", WebkitBackdropFilter: "blur(22px) saturate(190%)", boxShadow: "inset 0 1px 0.5px rgba(255,255,255,0.9), inset 0 0 0 1px rgba(11,19,43,0.06), 0 16px 40px rgba(11,19,43,0.12)", animationDelay: "0.6s" }}>
                <p style={{ margin: "0", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>Same cover, cheaper</p>
                <p style={{ margin: "2px 0 0", font: "700 30px/1.2 var(--font-display)", color: "var(--success-ink)", fontVariantNumeric: "tabular-nums" }}>Save €78</p>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "12px" }}>
                  <div style={{ display: "flex" }}>
                    <span title="Ageas" style={{ width: "32px", height: "32px", borderRadius: "9999px", background: "var(--white)", boxShadow: "0 0 0 2px var(--surface), inset 0 0 0 1px var(--line)", overflow: "hidden", display: "grid", placeItems: "center" }}>
                      <img src="/segurinho/ageas.png" alt="" style={{ width: "78%", height: "78%", objectFit: "contain" }} />
                    </span>
                    <span title="Allianz" style={{ marginLeft: "-10px", width: "32px", height: "32px", borderRadius: "9999px", background: "var(--white)", boxShadow: "0 0 0 2px var(--surface)", overflow: "hidden", display: "grid", placeItems: "center" }}>
                      <img src="/segurinho/allianz.png" alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                    </span>
                    <span title="Tranquilidade" style={{ marginLeft: "-10px", width: "32px", height: "32px", borderRadius: "9999px", background: "var(--white)", boxShadow: "0 0 0 2px var(--surface), inset 0 0 0 1px var(--line)", overflow: "hidden", display: "grid", placeItems: "center" }}>
                      <img src="/segurinho/tranquilidade.png" alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                    </span>
                    <span title="Fidelidade (placeholder logo)" style={{ marginLeft: "-10px", width: "32px", height: "32px", borderRadius: "9999px", background: "var(--success-ink)", color: "var(--white)", boxShadow: "0 0 0 2px var(--surface)", display: "grid", placeItems: "center" }}>
                      <svg width="14" height="14" viewBox="0 0 24 24">
                        <path d="M12 3l9 9-9 9-9-9z" fill="currentColor" />
                      </svg>
                    </span>
                  </div>
                  <span style={{ fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>a year with Ageas</span>
                </div>
              </div>
            </div>
            <div className="an-pop" style={{ position: "absolute", bottom: "0", left: "8%", width: "50%", animationDelay: "0.3s" }}>
              <div className="an-float" style={{ padding: "20px", borderRadius: "22px", background: "rgba(255,255,255,0.72)", backdropFilter: "blur(22px) saturate(190%)", WebkitBackdropFilter: "blur(22px) saturate(190%)", boxShadow: "inset 0 1px 0.5px rgba(255,255,255,0.9), inset 0 0 0 1px rgba(11,19,43,0.06), 0 16px 40px rgba(11,19,43,0.12)", animationDelay: "1.2s" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <span style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--sky)", color: "var(--on-sky)", display: "grid", placeItems: "center" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12.5l4.5 4.5L19 7" />
                    </svg>
                  </span>
                  <div style={{ minWidth: "0" }}>
                    <p style={{ margin: "0", fontSize: "16px", lineHeight: "22px", fontWeight: "600" }}>Claim approved</p>
                    <p style={{ margin: "0", fontSize: "13px", lineHeight: "18px", color: "var(--ink-muted)" }}>Paid out in 6 days</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <ul style={{ listStyle: "none", margin: "88px 0 0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "16px" }}>
          {vals.pains.map((p: any, _k: number) => (
            <li key={_k} className="an-up" style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "22px", borderRadius: "22px", background: "rgba(248,250,252,0.82)", boxShadow: "inset 0 0 0 1px var(--line)", animationDelay: p.delay }}>
              <span style={{ width: "44px", height: "44px", borderRadius: "9999px", background: "var(--cobalt-soft)", color: "var(--link)", display: "grid", placeItems: "center" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={p.d} />
                </svg>
              </span>
              <span>
                <span style={{ display: "block", fontSize: "17px", lineHeight: "24px", fontWeight: "700" }}>{p.title}</span>
                {' '}
                <span style={{ display: "block", marginTop: "2px", fontSize: "15px", lineHeight: "22px", color: "var(--ink-muted)" }}>{p.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
