/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/HomeDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) {
    super(props);
    var self = this, hash = function () { return typeof location !== 'undefined' && location.hash === '#chat'; };
    this.state = { period: 'm', done: [], q: 1, n: 0, asked: null, chat: false };
    if (hash() && typeof location !== 'undefined') location.replace('/ask');
    if (typeof window !== 'undefined') window.addEventListener('hashchange', function () { if (hash()) location.replace('/ask'); });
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
      { m: 38, name: 'Car', href: '/policies/open#car', sub: 'Fidelidade, renews 2 Jan', flag: 'Up €54', tileBg: 'var(--cobalt-soft)', tileInk: 'var(--link)', d: 'M3 13l2-6h14l2 6v5H3zM3 13h18M7 18v2M17 18v2' },
      { m: 4, name: 'Travel', href: '/policies/open#travel', sub: 'Allianz, renews 15 Feb', flag: 'Paying twice', tileBg: 'var(--sky-soft)', tileInk: 'var(--sky-deep)', d: 'M2 16l20-8-6 13-4-6zM12 15l-2 5' },
      { m: 9, name: 'Home contents', href: '/policies/open#home', sub: 'Tranquilidade, renews 1 Mar', flag: '', tileBg: 'var(--success-soft)', tileInk: 'var(--success-ink)', d: 'M3 10.5 12 3l9 7.5V20H3zM9 20v-6h6v6' },
      { m: 32, name: 'Health', href: '/policies/open#health', sub: 'Médis, renews 1 Jun', flag: '', tileBg: 'var(--cobalt-tint)', tileInk: 'var(--ink)', d: 'M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z' }
    ];
    var qs = [
      { label: 'Bike stolen outside?', q: 'Is my bike covered if it gets stolen in the street?', badge: 'Not covered', tone: 'danger', a: "Your contents policy only covers your bike at home. Stolen in the street, you'd pay.", clause: 'Tranquilidade contents policy, Art. 3.2: Items away from home', policy: '/policies/open#home', cta: 'Cover your bike from €3 a month', href: '/buy/bike', keys: ['bike', 'bicycle'] },
      { label: 'Broken car window?', q: 'What if someone breaks my car window?', badge: 'Covered', tone: 'covered', a: "Yes, and you don't pay a deductible.", clause: 'Fidelidade car policy, Art. 9: Broken glass', policy: '/policies/open#car', keys: ['window', 'glass', 'windscreen', 'windshield'] },
      { label: 'Dentist?', q: 'Does my health insurance cover the dentist?', badge: 'In part', tone: 'info', a: 'Check-ups only, at 20% off in the Médis network. Treatment is not included.', clause: 'Médis health policy, Art. 5.2: Dental care', policy: '/policies/open#health', keys: ['dentist', 'dental', 'teeth', 'tooth'] },
      { label: 'What renews next?', q: 'What renews next?', badge: '2 Jan', tone: 'info', a: 'Your car insurance. It goes up €54 a year, but Ageas has the same cover for €78 less.', clause: 'Fidelidade car policy, Particular terms', policy: '/policies/open#car', cta: 'Compare offers', href: '/compare', keys: ['renew', 'expire', 'cheaper'] },
      { label: 'Laptop stolen at home?', q: 'If my laptop is stolen at home, who pays?', badge: 'Covered', tone: 'covered', a: 'Your contents policy pays up to €2,500 per item. You pay the first €150.', clause: 'Tranquilidade contents policy, Art. 3.4: Theft', policy: '/policies/open#home', keys: ['laptop', 'computer', 'burglar', 'break-in', 'broke in', 'robbed', 'stolen', 'theft', 'steal', 'stole'] },
      { badge: 'Not covered', tone: 'danger', a: "Your car policy doesn't cover theft. That needs an extra cover.", clause: 'Fidelidade car policy, Art. 6: Optional cover', policy: '/policies/open#car', keys: ['car+stol', 'car+theft', 'car+steal'] },
      { badge: 'In part', tone: 'info', a: "If it's stolen at home, your contents policy pays. If it breaks, or it's stolen outside, none of your policies pays.", clause: 'Tranquilidade contents policy, Art. 3.4: Theft', policy: '/policies/open#home', keys: ['phone', 'mobile'] },
      { badge: 'In part', tone: 'info', a: 'Damage to the other car and to people is covered, up to €6,450,000. Repairs to your own car are not.', clause: 'Fidelidade car policy, Art. 4: Third-party liability', policy: '/policies/open#car', keys: ['accident', 'crash', 'collision', 'bumped'] },
      { badge: 'Covered', tone: 'covered', a: 'Your contents policy pays for your things damaged by water. You pay the first €150.', clause: 'Tranquilidade contents policy, Art. 3.1: Water damage', policy: '/policies/open#home', keys: ['water', 'leak', 'flood', 'pipe'] },
      { badge: 'Paying twice', tone: 'danger', a: 'Your Allianz travel policy and your Visa card cover the same trips, so you pay twice.', clause: 'Allianz travel policy, Art. 2: What is covered', policy: '/policies/open#travel', cta: 'See why', href: '/buy', keys: ['travel', 'trip', 'abroad', 'holiday', 'vacation', 'flight', 'luggage', 'visa'] },
      { badge: 'Covered', tone: 'covered', a: 'Yes. Doctors and hospital stays in the Médis network are covered. You pay €15 a visit.', clause: 'Médis health policy, Art. 3: Doctors and hospitals', policy: '/policies/open#health', keys: ['doctor', 'hospital', 'sick', 'surgery', 'emergency', 'medical', 'physio'] },
      { q: "I'd like to talk to a person", badge: 'A person', tone: 'neutral', a: 'Sure. Rita, from our team, will reply here within the hour on working days.' },
      { badge: 'Not in your policies', tone: 'neutral', a: "I couldn't find this in your 4 policies, and I won't guess. Someone from our team will check and reply here within a day." }
    ];
    var HUMAN = 11, NONE = 12, ORDER = [0, 5, 1, 2, 3, 6, 7, 8, 9, 10, 4];
    function match(t) {
      t = t.toLowerCase();
      for (var i = 0; i < ORDER.length; i++) {
        var keys = qs[ORDER[i]].keys;
        for (var j = 0; j < keys.length; j++) {
          if (keys[j].split('+').every(function (w) { return t.indexOf(w) >= 0; })) return ORDER[i];
        }
      }
      return NONE;
    }
    function send(e) {
      e.preventDefault();
      var input = e.currentTarget.querySelector('input'), t = input.value.trim();
      if (!t) return;
      input.value = '';
      self.setState({ q: match(t), asked: t, n: st.n + 1 });
    }
    var x = qs[st.q];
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
      a: { q: st.asked || x.q, answer: x.a, badge: x.badge, badgeClass: 'sg-badge sg-badge-' + x.tone, clause: x.clause || '', hasClause: !!x.clause, policy: x.policy || '#', hasCta: !!x.cta, cta: x.cta || '', href: x.href || '#' },
      send: send,
      questions: [1, 2, 4].map(function (k) {
        var on = k === st.q && !st.asked;
        return { short: qs[k].label, pressed: on ? 'true' : 'false', bg: on ? 'var(--cobalt)' : 'var(--surface)', color: on ? 'var(--on-cobalt)' : 'var(--ink)', ring: on ? 'none' : 'inset 0 0 0 1px var(--line)', pick: function () { self.setState({ q: k, asked: null }); } };
      })
    };
  }
}
