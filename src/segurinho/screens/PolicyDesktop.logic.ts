/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/PolicyDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'in', q: 0 }; }
  renderVals() {
    var self = this, st = this.state;
    var tick = 'M5 12.5l4.5 4.5L19 7', cross = 'M7 7l10 10M17 7 7 17';
    var covered = [
      { t: 'Damage to other people', plain: 'If you cause an accident, we pay for the other side, up to €6,450,000.', clause: 'Art. 4: Third-party liability' },
      { t: 'Broken glass', plain: 'Windscreen, windows and rear window. No deductible.', clause: 'Art. 9: Broken glass' },
      { t: 'Towing and roadside help', plain: '24 hours a day, up to 150 km, in Portugal and Spain.', clause: 'Art. 12: Roadside assistance' },
      { t: 'Legal help', plain: 'A lawyer if there is a dispute after an accident, up to €5,000.', clause: 'Art. 14: Legal protection' }
    ];
    var notCovered = [
      { t: 'Damage to your own car', plain: 'After an accident, you pay to repair your car.', clause: 'Art. 4.3: Exclusions' },
      { t: 'Car theft', plain: 'This needs an extra cover.', clause: 'Art. 6: Optional cover' },
      { t: 'New drivers', plain: "Anyone who's had a licence for under 2 years can't drive it.", clause: 'Art. 2.5: Drivers' }
    ];
    var isIn = st.tab === 'in';
    var list = isIn ? covered : notCovered;
    var qs = [
      { short: 'Lend it to a friend?', q: 'Can I lend my car to a friend?', badge: 'Covered', tone: 'covered', answer: "Yes, if they've had a licence for over 2 years. Otherwise they're not covered.", clause: 'General terms, Art. 2.5: Drivers' },
      { short: 'Hit a post on my own?', q: 'What if I hit a post on my own?', badge: 'Not covered', tone: 'danger', answer: "Damage to your car isn't covered, as you only have third-party cover. Damage to the post is.", clause: 'General terms, Art. 4.3: Exclusions' },
      { short: 'Towing if it breaks down?', q: 'Is towing paid if the car breaks down?', badge: 'Covered', tone: 'covered', answer: 'Yes, 24 hours a day, up to 150 km. Call the number on your Fidelidade card.', clause: 'Special terms, Art. 12: Roadside assistance' }
    ];
    var a = qs[st.q];
    return {
      pillSize: 40, no: false,
      tabs: [['in', 'Covered (' + covered.length + ')'], ['out', 'Not covered (' + notCovered.length + ')']].map(function (t) {
        var on = st.tab === t[0];
        return { label: t[1], sel: on ? 'true' : 'false', bg: on ? 'var(--surface)' : 'transparent', color: on ? 'var(--ink)' : 'var(--ink-muted)', shadow: on ? '0 2px 8px rgba(11,19,43,0.08)' : 'none', pick: function () { self.setState({ tab: t[0] }); } };
      }),
      items: list.map(function (c, i) {
        return Object.assign({}, c, {
          d: isIn ? tick : cross,
          tileBg: isIn ? 'var(--sky-soft)' : 'var(--danger-soft)',
          tileInk: isIn ? 'var(--sky-deep)' : 'var(--danger-ink)',
          delay: (i * 0.05) + 's'
        });
      }),
      details: [
        { k: 'Policy number', v: 'AU-2023-448120' },
        { k: 'Since', v: '2 Jan 2023' },
        { k: 'Payment', v: 'Monthly by direct debit' },
        { k: 'Main driver', v: 'Inês Rocha' }
      ],
      a: { q: a.q, badge: a.badge, badgeClass: 'sg-badge sg-badge-' + a.tone, answer: a.answer, clause: a.clause },
      questions: qs.map(function (x, k) {
        var on = k === st.q;
        return { short: x.short, pressed: on ? 'true' : 'false', bg: on ? 'var(--cobalt)' : 'var(--surface)', color: on ? 'var(--on-cobalt)' : 'var(--ink)', ring: on ? 'none' : 'inset 0 0 0 1px var(--line)', pick: function () { self.setState({ q: k }); } };
      })
    };
  }
}
