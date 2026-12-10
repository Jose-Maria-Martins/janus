/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/ProfileDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { renewals: true, claims: true, icon: (function () { try { return localStorage.getItem('sg-icon') || 'wrap'; } catch (e) { return 'wrap'; } })() }; }
  renderVals() {
    var self = this, st = this.state;
    var opts = [
      { id: 'renewals', label: 'Renewals and price rises', sub: '30 days before, by push and email' },
      { id: 'claims', label: 'Claim updates', sub: 'Whenever a claim moves forward' }
    ];
    return {
      icons: [['wrap', 'Wrap'], ['pill', 'Sidekick'], ['aura', 'Aura']].map(function (c) {
        var on = st.icon === c[0];
        return { label: c[1], src: '/segurinho/icons/' + c[0] + '-180.png', checked: on ? 'true' : 'false', ring: on ? '0 0 0 3px var(--cobalt)' : '0 0 0 1px var(--line-strong)', weight: on ? 700 : 500,
          pick: function () {
            try { localStorage.setItem('sg-icon', c[0]); } catch (e) {}
            document.querySelectorAll('link[data-sg-icon]').forEach(function (l) { l.href = l.getAttribute('href').replace(/wrap|pill|aura/, c[0]); });
            self.setState({ icon: c[0] });
          } };
      }),
      stats: [['4', 'policies'], ['4', 'insurers'], ['€83', 'a month']].map(function (s, i) {
        return { v: s[0], k: s[1], delay: (0.1 + i * 0.06) + 's' };
      }),
      account: [
        { t: 'Personal details', sub: 'Email, phone, address', href: '#', d: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6 8-6s8 2 8 6', tileBg: 'var(--cobalt-soft)', tileInk: 'var(--link)' },
        { t: 'Payments', sub: 'Direct debit, account ending 4821', href: '#', d: 'M3 6h18v12H3zM3 10h18M7 15h3', tileBg: 'var(--success-soft)', tileInk: 'var(--success-ink)' },
        { t: 'Mediation agreement', sub: 'Signed 12 Nov 2026', href: '#', d: 'M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h4', tileBg: 'var(--sky-soft)', tileInk: 'var(--sky-deep)' },
        { t: 'Talk to a person', sub: 'Chat, phone or email. Replies within hours.', href: '/ask', d: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z', tileBg: 'var(--ink)', tileInk: 'var(--white)' }
      ],
      toggles: opts.map(function (o, i) {
        var on = !!st[o.id];
        return {
          label: o.label, sub: o.sub, border: i ? '1px solid var(--line)' : '0',
          checked: on ? 'true' : 'false',
          track: on ? 'var(--cobalt)' : 'var(--line-strong)',
          x: on ? 'translateX(20px)' : 'none',
          flip: function () { var n = {}; n[o.id] = !st[o.id]; self.setState(n); }
        };
      })
    };
  }
}
