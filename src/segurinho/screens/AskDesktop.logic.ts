/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/AskDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { q: 0, n: 0, asked: null }; }
  renderVals() {
    var self = this, st = this.state;
    var LOGOS = { TR: '/segurinho/tranquilidade.png', AL: '/segurinho/allianz.png', AG: '/segurinho/ageas.png', GE: '/segurinho/generali.png' };
    var LOGOW = { AG: '78%', GE: '80%' };
    var PH = { FI: ['var(--success-ink)', 'M12 3l9 9-9 9-9-9z'], MD: ['var(--sky-deep)', 'M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z'], ZU: ['var(--ink)', 'M12 4l8 15H4z'], LU: ['var(--link)', 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z'], MC: ['var(--ink-body)', 'M4 6h16v5H4zM4 14h10v5H4z'] };
    var PHX = ['var(--ink-muted)', 'M6 6h12v12H6z'];
    function logo(id) { var p = PH[id] || PHX; return { logo: LOGOS[id] || '', hasLogo: !!LOGOS[id], noLogo: !LOGOS[id], logoW: LOGOW[id] || '100%', phBg: p[0], phD: p[1] }; }
    var qs = [
      { label: 'Bike stolen outside?', q: 'Is my bike covered if it gets stolen in the street?', badge: 'Not covered', tone: 'danger', a: "Your contents policy only covers your bike at home. Stolen in the street, you'd pay.", clause: 'Tranquilidade contents policy, Art. 3.2: Items away from home', policy: '/policies#home', cta: 'Cover your bike from €3 a month', href: '/buy/bike', keys: ['bike', 'bicycle'] },
      { label: 'Broken car window?', q: 'What if someone breaks my car window?', badge: 'Covered', tone: 'covered', a: "Yes, and you don't pay a deductible.", clause: 'Fidelidade car policy, Art. 9: Broken glass', policy: '/policies#car', keys: ['window', 'glass', 'windscreen', 'windshield'] },
      { label: 'Dentist?', q: 'Does my health insurance cover the dentist?', badge: 'In part', tone: 'info', a: 'Check-ups only, at 20% off in the Médis network. Treatment is not included.', clause: 'Médis health policy, Art. 5.2: Dental care', policy: '/policies#health', keys: ['dentist', 'dental', 'teeth', 'tooth'] },
      { label: 'What renews next?', q: 'What renews next?', badge: '2 Jan', tone: 'info', a: 'Your car insurance. It goes up €54 a year, but Ageas has the same cover for €78 less.', clause: 'Fidelidade car policy, Particular terms', policy: '/policies#car', cta: 'Compare offers', href: '/compare', keys: ['renew', 'expire', 'cheaper'] },
      { label: 'Laptop stolen at home?', q: 'If my laptop is stolen at home, who pays?', badge: 'Covered', tone: 'covered', a: 'Your contents policy pays up to €2,500 per item. You pay the first €150.', clause: 'Tranquilidade contents policy, Art. 3.4: Theft', policy: '/policies#home', keys: ['laptop', 'computer', 'burglar', 'break-in', 'broke in', 'robbed', 'stolen', 'theft', 'steal', 'stole'] },
      { badge: 'Not covered', tone: 'danger', a: "Your car policy doesn't cover theft. That needs an extra cover.", clause: 'Fidelidade car policy, Art. 6: Optional cover', policy: '/policies#car', keys: ['car+stol', 'car+theft', 'car+steal'] },
      { badge: 'In part', tone: 'info', a: "If it's stolen at home, your contents policy pays. If it breaks, or it's stolen outside, none of your policies pays.", clause: 'Tranquilidade contents policy, Art. 3.4: Theft', policy: '/policies#home', keys: ['phone', 'mobile'] },
      { badge: 'In part', tone: 'info', a: 'Damage to the other car and to people is covered, up to €6,450,000. Repairs to your own car are not.', clause: 'Fidelidade car policy, Art. 4: Third-party liability', policy: '/policies#car', keys: ['accident', 'crash', 'collision', 'bumped'] },
      { badge: 'Covered', tone: 'covered', a: 'Your contents policy pays for your things damaged by water. You pay the first €150.', clause: 'Tranquilidade contents policy, Art. 3.1: Water damage', policy: '/policies#home', keys: ['water', 'leak', 'flood', 'pipe'] },
      { badge: 'Paying twice', tone: 'danger', a: 'Your Allianz travel policy and your Visa card cover the same trips, so you pay twice.', clause: 'Allianz travel policy, Art. 2: What is covered', policy: '/policies#travel', cta: 'See why', href: '/buy', keys: ['travel', 'trip', 'abroad', 'holiday', 'vacation', 'flight', 'luggage', 'visa'] },
      { badge: 'Covered', tone: 'covered', a: 'Yes. Doctors and hospital stays in the Médis network are covered. You pay €15 a visit.', clause: 'Médis health policy, Art. 3: Doctors and hospitals', policy: '/policies#health', keys: ['doctor', 'hospital', 'sick', 'surgery', 'emergency', 'medical', 'physio'] },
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
      markSize: 44, avatarSize: 32, no: false,
      even: st.n % 2 === 0, odd: st.n % 2 === 1,
      x: { q: st.asked || x.q, a: x.a, badge: x.badge, badgeClass: 'sg-badge sg-badge-' + x.tone, clause: x.clause || '', hasClause: !!x.clause, policy: x.policy || '#', hasCta: !!x.cta, cta: x.cta || '', href: x.href || '#' },
      send: send,
      talk: function () { self.setState({ q: HUMAN, asked: null, n: st.n + 1 }); },
      chips: qs.slice(0, 5).map(function (c, k) {
        var on = k === st.q && !st.asked;
        return { label: c.label, pressed: on ? 'true' : 'false', bg: on ? 'var(--cobalt)' : 'var(--cobalt-soft)', color: on ? 'var(--on-cobalt)' : 'var(--link)',
          pick: function () { if (!on) self.setState({ q: k, asked: null, n: st.n + 1 }); } };
      }),
      sources: [
        ['FI', 'Car', 'Fidelidade'], ['AL', 'Travel', 'Allianz'], ['TR', 'Home contents', 'Tranquilidade'], ['MD', 'Health', 'Médis']
      ].map(function (s) { return Object.assign(logo(s[0]), { name: s[1], sub: s[2] }); })
    };
  }
}
