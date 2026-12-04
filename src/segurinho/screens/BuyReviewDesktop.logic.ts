/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/BuyReviewDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { freq: 'm', bought: false }; }
  renderVals() {
    var self = this, st = this.state, cur = st.freq;
    var opts = [
      { id: 'm', label: 'Monthly', price: '€3', per: 'a month', hint: "That's €36 a year. You can switch at renewal.", total: '€86 a month' },
      { id: 'y', label: 'Yearly', price: '€34', per: 'a year', hint: 'Save €2 compared with paying monthly.', total: '€1,030 a year' }
    ];
    var pick = opts.filter(function (o) { return o.id === cur; })[0];
    return {
      reviewing: !st.bought,
      bought: st.bought,
      price: pick.price, per: pick.per, hint: pick.hint, total: pick.total,
      buy: function () { self.setState({ bought: true }); },
      undo: function () { self.setState({ bought: false }); },
      points: [
        { t: 'Theft and damage, anywhere', s: 'In the street, at work, on holiday.', d: 'M5 12.5l4.5 4.5L19 7', bg: 'var(--sky-soft)', ink: 'var(--sky-deep)' },
        { t: 'You pay the first €50', s: 'Per claim. Ageas pays the rest, up to €900.', d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v4.5M12 16v.01', bg: 'var(--surface-cloud)', ink: 'var(--ink)' },
        { t: 'Lock it when you leave it', s: "Otherwise theft isn't covered.", d: 'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v10H5z', bg: 'var(--surface-cloud)', ink: 'var(--ink)' }
      ].map(function (p, i) { return Object.assign({}, p, { delay: (0.1 + i * 0.06) + 's' }); }),
      freq: opts.map(function (o) {
        var on = o.id === cur;
        return {
          label: o.label,
          pressed: on ? 'true' : 'false',
          bg: on ? 'var(--white)' : 'transparent',
          color: on ? 'var(--link)' : 'var(--on-cobalt)',
          pick: function () { self.setState({ freq: o.id }); }
        };
      })
    };
  }
}
