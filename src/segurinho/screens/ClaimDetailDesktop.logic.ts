/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/ClaimDetailDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { cal: false }; }
  renderVals() {
    var self = this, st = this.state;
    var steps = [
      { label: 'Reported', date: '18 Nov 2026', state: 'done' },
      { label: 'Tranquilidade confirmed cover', date: '20 Nov 2026', state: 'done' },
      { label: 'Assessor visit', date: '5 Dec, 9:00-13:00', state: 'now' },
      { label: 'Payment', date: 'Usually 10 days later', state: 'next' }
    ];
    return {
      calPressed: st.cal ? 'true' : 'false',
      calLabel: st.cal ? 'Added' : 'Add to calendar',
      calClass: st.cal ? 'sg-btn sg-btn-sm sg-btn-secondary' : 'sg-btn sg-btn-sm sg-btn-primary',
      toggleCal: function () { self.setState({ cal: !st.cal }); },
      steps: steps.map(function (s, i) {
        return Object.assign({}, s, {
          done: s.state === 'done',
          delay: (0.15 + i * 0.08) + 's',
          pulse: s.state === 'now' ? 'an-pulse' : '',
          dot: s.state === 'done' ? 'var(--cobalt)' : s.state === 'now' ? 'var(--sky)' : 'var(--surface)',
          ring: s.state === 'next' ? 'inset 0 0 0 2px var(--line-strong)' : 'none',
          line: i === steps.length - 1 ? 'transparent' : (s.state === 'done' ? 'var(--cobalt)' : 'var(--line)'),
          weight: s.state === 'now' ? 700 : 500,
          color: s.state === 'next' ? 'var(--ink-subtle)' : 'var(--ink)'
        });
      })
    };
  }
}
