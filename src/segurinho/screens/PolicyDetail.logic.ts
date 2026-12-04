/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/PolicyDetail.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'yes' }; }
  renderVals() {
    var self = this, st = this.state;
    function b(i) { return i ? '1px solid var(--line)' : '0'; }
    var yes = [
      { t: 'Damage to other people', plain: 'If you cause an accident, we pay for the other side, up to €6,450,000.', clause: 'Art. 4: Third-party liability' },
      { t: 'Broken glass', plain: 'Windscreen, windows and rear window. No deductible.', clause: 'Art. 9: Broken glass' },
      { t: 'Towing and roadside help', plain: '24 hours a day, up to 150 km, in Portugal and Spain.', clause: 'Art. 12: Roadside assistance' },
      { t: 'Legal help', plain: 'A lawyer if there is a dispute after an accident, up to €5,000.', clause: 'Art. 14: Legal protection' }
    ];
    var no = [
      { t: 'Damage to your own car', plain: 'After an accident, you pay to repair your car.', clause: 'Art. 4.3: Exclusions' },
      { t: 'Car theft', plain: 'This needs an extra cover.', clause: 'Art. 6: Optional cover' },
      { t: 'New drivers', plain: "Anyone who's had a licence for under 2 years can't drive it.", clause: 'Art. 2.5: Drivers' }
    ];
    var isYes = st.tab === 'yes';
    return {
      tabs: [['yes', 'Covered (4)'], ['no', 'Not covered (3)']].map(function (t) {
        var on = st.tab === t[0];
        return { label: t[1], selected: on ? 'true' : 'false', bg: on ? 'var(--surface)' : 'transparent', color: on ? 'var(--ink)' : 'var(--ink-muted)', shadow: on ? '0 2px 8px rgba(11,19,43,0.08)' : 'none', pick: function () { self.setState({ tab: t[0] }); } };
      }),
      items: (isYes ? yes : no).map(function (c, i) {
        return Object.assign({}, c, {
          border: b(i),
          delay: (i * 0.05) + 's',
          d: isYes ? 'M5 12.5l4.5 4.5L19 7' : 'M7 7l10 10M17 7 7 17',
          dotBg: isYes ? 'var(--sky-soft)' : 'var(--danger-soft)',
          dotInk: isYes ? 'var(--sky-deep)' : 'var(--danger-ink)'
        });
      }),
      details: [
        { k: 'Payment', v: 'Monthly by direct debit' },
        { k: 'Main driver', v: 'Inês Rocha' },
        { k: 'Since', v: '2 Jan 2023' }
      ]
    };
  }
}
