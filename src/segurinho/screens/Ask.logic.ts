/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/Ask.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { q: 0, n: 0 }; }
  renderVals() {
    var self = this, st = this.state;
    var qs = [
      { label: 'Bike stolen outside?', q: 'Is my bike covered if it gets stolen in the street?', badge: 'Not covered', tone: 'danger', a: "Your contents policy only covers your bike at home. Stolen in the street, you'd pay.", clause: 'Tranquilidade contents policy, Art. 3.2: Items away from home', cta: 'Cover your bike from €3 a month', href: '/buy/bike' },
      { label: 'Broken car window?', q: 'What if someone breaks my car window?', badge: 'Covered', tone: 'covered', a: "Yes, and you don't pay a deductible.", clause: 'Fidelidade car policy, Art. 9: Broken glass' },
      { label: 'Dentist?', q: 'Does my health insurance cover the dentist?', badge: 'In part', tone: 'info', a: 'Check-ups only, at 20% off in the Médis network. Treatment is not included.', clause: 'Médis health policy, Art. 5.2: Dental care' },
      { label: 'What renews next?', q: 'What renews next?', badge: '2 Jan', tone: 'info', a: 'Your car insurance. It goes up €54 a year, but Ageas has the same cover for €78 less.', clause: 'Fidelidade car policy, Particular terms', cta: 'Compare offers', href: '/compare' },
      { label: 'Laptop stolen at home?', q: 'If my laptop is stolen at home, who pays?', badge: 'Covered', tone: 'covered', a: 'Your contents policy pays up to €2,500 per item. You pay the first €150.', clause: 'Tranquilidade contents policy, Art. 3.4: Theft' }
    ];
    var x = qs[st.q];
    return {
      markSize: 36, avatarSize: 28, no: false,
      even: st.n % 2 === 0, odd: st.n % 2 === 1,
      x: { q: x.q, a: x.a, badge: x.badge, badgeClass: 'sg-badge sg-badge-' + x.tone, clause: x.clause, hasCta: !!x.cta, cta: x.cta || '', href: x.href || '#' },
      chips: qs.map(function (c, k) {
        var on = k === st.q;
        return { label: c.label, pressed: on ? 'true' : 'false', bg: on ? 'var(--cobalt)' : 'var(--cobalt-soft)', color: on ? 'var(--on-cobalt)' : 'var(--link)', ring: 'none',
          pick: function () { if (k !== st.q) self.setState({ q: k, n: st.n + 1 }); } };
      })
    };
  }
}
