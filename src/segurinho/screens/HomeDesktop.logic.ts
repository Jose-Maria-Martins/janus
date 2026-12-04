/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/HomeDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) {
    super(props);
    var self = this, hash = function () { return typeof location !== 'undefined' && location.hash === '#chat'; };
    this.state = { period: 'm', done: [], q: 0, chat: hash() };
    if (typeof window !== 'undefined') window.addEventListener('hashchange', function () { if (hash()) self.setState({ chat: true }); });
  }
  renderVals() {
    var self = this, st = this.state, yr = st.period === 'y';
    function eur(n) { return '€' + n.toLocaleString('en-GB', { minimumFractionDigits: n % 1 ? 2 : 0 }); }
    var all = [
      { id: 'renew', kind: 'Renewal', d: 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4', chipBg: 'var(--cobalt-soft)', chipInk: 'var(--link)',
        title: 'Your car insurance goes up €54 on 2 Jan', why: 'Ageas gives you the same cover for €78 less a year.', action: 'Compare offers', href: '/compare', later: 'Later' },
      { id: 'double', kind: 'Paying twice', d: 'M8 8h12v12H8zM4 16V4h12', chipBg: 'var(--danger-soft)', chipInk: 'var(--danger-ink)',
        title: "You're paying twice for travel cover", why: 'Your Visa card already covers your trips.', action: 'See why', href: '/buy', later: 'Later' },
      { id: 'gap', kind: 'Gap', d: 'M12 5v14M5 12h14', chipBg: 'var(--sky-soft)', chipInk: 'var(--sky-deep)',
        title: "Your bike isn't covered outside home", why: 'Cover it from €3 a month.', action: 'See options', href: '/buy/bike', later: 'Later' },
      { id: 'life', kind: 'Check-in', d: 'M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7', chipBg: 'var(--surface-cloud)', chipInk: 'var(--ink)',
        title: 'Has anything changed this year?', why: 'New job, flat or car? Your cover might need a tweak.', action: 'Tell us', href: '/check-in', later: 'Nothing' }
    ];
    var left = all.filter(function (f) { return st.done.indexOf(f.id) < 0; });
    var n = left.length;
    var policies = [
      { m: 38, name: 'Car', sub: 'Fidelidade, renews 2 Jan', flag: 'Up €54', tileBg: 'var(--cobalt-soft)', tileInk: 'var(--link)', d: 'M3 13l2-6h14l2 6v5H3zM3 13h18M7 18v2M17 18v2' },
      { m: 4, name: 'Travel', sub: 'Allianz, renews 15 Feb', flag: 'Paying twice', tileBg: 'var(--sky-soft)', tileInk: 'var(--sky-deep)', d: 'M2 16l20-8-6 13-4-6zM12 15l-2 5' },
      { m: 9, name: 'Home contents', sub: 'Tranquilidade, renews 1 Mar', flag: '', tileBg: 'var(--success-soft)', tileInk: 'var(--success-ink)', d: 'M3 10.5 12 3l9 7.5V20H3zM9 20v-6h6v6' },
      { m: 32, name: 'Health', sub: 'Médis, renews 1 Jun', flag: '', tileBg: 'var(--cobalt-tint)', tileInk: 'var(--ink)', d: 'M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z' }
    ];
    var qs = [
      { short: 'Broken car window?', q: 'Am I covered if someone breaks my car window?', badge: 'Covered', tone: 'covered', answer: "Yes. Broken glass is covered and you don't pay a deductible.", clause: 'Fidelidade car policy, Art. 9: Broken glass' },
      { short: 'Dentist?', q: 'Does my health insurance cover the dentist?', badge: 'In part', tone: 'info', answer: 'Check-ups only, at 20% off in the Médis network. Treatment is not included.', clause: 'Médis health policy, Art. 5.2: Dental care' },
      { short: 'Laptop stolen at home?', q: 'If my laptop is stolen at home, who pays?', badge: 'Covered', tone: 'covered', answer: 'Your contents policy pays up to €2,500 per item. You pay the first €150.', clause: 'Tranquilidade contents policy, Art. 3.4: Theft' }
    ];
    var a = qs[st.q];
    return {
      pillSize: 40, fabSize: 44, no: false,
      chatOpen: !!st.chat, chatClosed: !st.chat,
      openChat: function () { self.setState({ chat: true }); },
      closeChat: function () { if (typeof history !== 'undefined' && location.hash === '#chat') history.replaceState(null, '', location.pathname + location.search); self.setState({ chat: false }); },
      totalLabel: yr ? 'You pay a year' : 'Your monthly bill',
      total: eur(yr ? 996 : 83),
      per: yr ? 'a year' : 'a month',
      periods: [['m', 'Month'], ['y', 'Year']].map(function (p) {
        var on = st.period === p[0];
        return { label: p[1], pressed: on ? 'true' : 'false', bg: on ? 'var(--white)' : 'transparent', color: on ? 'var(--link)' : 'var(--on-cobalt)', pick: function () { self.setState({ period: p[0] }); } };
      }),
      hasItems: n > 0, noItems: n === 0,
      counter: n ? '1 of ' + n : '',
      f: n ? left[0] : all[0],
      dismiss: function () { if (n) self.setState({ done: st.done.concat([left[0].id]) }); },
      reset: function () { self.setState({ done: [] }); },
      policies: policies.map(function (p, i) {
        return Object.assign({}, p, { price: eur(yr ? p.m * 12 : p.m), hasFlag: !!p.flag, delay: (0.2 + i * 0.06) + 's' });
      }),
      payments: [['1', 'Jan', 'Médis health', 32], ['2', 'Jan', 'Car, new price', 42.5], ['8', 'Jan', 'Home contents', 9]].map(function (p) {
        return { day: p[0], month: p[1], name: p[2], amount: eur(p[3]) };
      }),
      a: { q: a.q, badge: a.badge, badgeClass: 'sg-badge sg-badge-' + a.tone, answer: a.answer, clause: a.clause },
      questions: qs.map(function (x, k) {
        var on = k === st.q;
        return { short: x.short, pressed: on ? 'true' : 'false', bg: on ? 'var(--cobalt)' : 'var(--surface)', color: on ? 'var(--on-cobalt)' : 'var(--ink)', ring: on ? 'none' : 'inset 0 0 0 1px var(--line)', pick: function () { self.setState({ q: k }); } };
      })
    };
  }
}
