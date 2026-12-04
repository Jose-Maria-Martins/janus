/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/CheckInDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { on: ['job'] }; }
  renderVals() {
    var self = this, st = this.state;
    var events = [
      { id: 'job', label: 'New job', d: 'M4 8h16v12H4zM9 8V5h6v3M4 13h16', t: 'If your new employer gives you health insurance, you could drop Médis and save €384 a year.' },
      { id: 'home', label: 'New flat', d: 'M3 10.5 12 3l9 7.5V20H3zM9 20v-6h6v6', t: 'Update the address on your contents policy. The price can change with the area.' },
      { id: 'car', label: 'New car', d: 'M3 13l2-6h14l2 6v5H3zM3 13h18M7 18v2M17 18v2', t: 'We move your car insurance to the new car before you drive it.' },
      { id: 'trip', label: 'Long trip', d: 'M2 16l20-8-6 13-4-6zM12 15l-2 5', t: 'Your Visa card covers trips up to 90 days. Longer than that needs its own policy.' }
    ];
    var advice = events.filter(function (e) { return st.on.indexOf(e.id) >= 0; }).map(function (e) { return { label: e.label, t: e.t }; });
    return {
      events: events.map(function (e) {
        var on = st.on.indexOf(e.id) >= 0;
        return {
          label: e.label, d: e.d, pressed: on ? 'true' : 'false',
          bg: on ? 'var(--cobalt)' : 'var(--surface-cloud)', color: on ? 'var(--on-cobalt)' : 'var(--ink)',
          flip: function () { var o = st.on.slice(), k = o.indexOf(e.id); if (k >= 0) o.splice(k, 1); else o.push(e.id); self.setState({ on: o }); }
        };
      }),
      advice: advice, hasAdvice: advice.length > 0, noAdvice: advice.length === 0
    };
  }
}
