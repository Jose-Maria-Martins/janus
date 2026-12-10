/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/CompareOffers.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { pick: 0, switched: false, signed: false }; }
  renderVals() {
    var self = this, st = this.state;
    var Y = 'M12 19V5M6 11l6-6 6 6', N = 'M12 5v14M6 13l6 6 6-6', S = 'M5 12h14';
    function eur(n) { return '€' + n.toLocaleString('en-GB'); }
    var LOGOS = { TR: '/segurinho/img/757e6428f7.png', AL: '/segurinho/img/f9811e77c6.png', AG: '/segurinho/img/0b754a2022.png', GE: '/segurinho/img/72bcf94d78.png' };
    var PH = { FI: ['var(--success-ink)', 'M12 3l9 9-9 9-9-9z'], MD: ['var(--sky-deep)', 'M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z'], ZU: ['var(--ink)', 'M12 4l8 15H4z'], LU: ['var(--link)', 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z'], MC: ['var(--ink-body)', 'M4 6h16v5H4zM4 14h10v5H4z'] };
    var PHX = ['var(--ink-muted)', 'M6 6h12v12H6z'];
    var LOGOW = { AG: '78%', GE: '80%' };
    var offers = [
      { ini: 'AG', name: 'Ageas', year: 432, diffs: [['y', 'Adds a replacement car for 5 days'], ['n', 'Towing up to 100 km (you have 150 km now)'], ['s', 'Everything else stays the same']] },
      { ini: 'AL', name: 'Allianz', year: 468, diffs: [['y', 'Towing with no distance limit'], ['n', 'You pay the first €50 for broken glass'], ['n', 'No legal help']] },
      { ini: 'TR', name: 'Tranquilidade', year: 492, diffs: [['n', 'Legal help only up to €3,000'], ['s', 'Everything else stays the same']] },
      { ini: 'FI', name: 'Fidelidade', year: 510, current: true, diffs: [['s', 'Everything stays the same, at the new price of €42.50 a month']] }
    ];
    var sel = offers[st.pick];
    return {
      offers: offers.map(function (o, k) {
        var on = k === st.pick;
        return {
          ini: o.ini, name: o.name, year: eur(o.year), open: on,
          tag: o.current ? 'Your policy, from 2 Jan' : 'Save ' + eur(510 - o.year) + ' a year' + (k === 0 ? ', best price' : ''),
          tagColor: o.current ? 'var(--ink-muted)' : 'var(--success-ink)',
          checked: on ? 'true' : 'false',
          bg: on ? 'var(--surface)' : 'var(--surface-cloud)',
          ring: on ? 'inset 0 0 0 2px var(--cobalt), 0 12px 28px rgba(11,19,43,0.10)' : 'none',
          tileBg: LOGOS[o.ini] ? 'var(--white)' : (on ? 'var(--cobalt)' : 'var(--surface)'), tileRing: LOGOS[o.ini] ? 'inset 0 0 0 1px var(--line)' : 'none', logo: LOGOS[o.ini] || '', hasLogo: !!LOGOS[o.ini], noLogo: !LOGOS[o.ini], phBg: (PH[o.ini] || PHX)[0], phD: (PH[o.ini] || PHX)[1], logoW: LOGOW[o.ini] || (o.ini === 'AL' ? '78%' : '100%'), 
          tileInk: on ? 'var(--on-cobalt)' : 'var(--ink)',
          delay: (k * 0.05) + 's',
          diffs: o.diffs.map(function (d) {
            return { t: d[1], d: d[0] === 'y' ? Y : d[0] === 'n' ? N : S,
              bg: d[0] === 'y' ? 'var(--success-soft)' : d[0] === 'n' ? 'var(--danger-soft)' : 'var(--surface-cloud)',
              ink: d[0] === 'y' ? 'var(--success-ink)' : d[0] === 'n' ? 'var(--danger-ink)' : 'var(--ink-muted)' };
          }),
          pick: function () { self.setState({ pick: k, switched: false, signed: false }); }
        };
      }),
      cta: sel.current ? 'Keep Fidelidade' : 'Switch to ' + sel.name + ' for ' + eur(sel.year),
      note: sel.current ? "It renews on its own on 2 Jan. You don't need to do anything." : 'We handle everything. Nothing changes until you say yes.',
      confirm: function () { self.setState({ switched: true, signed: false }); },
      undo: function () { self.setState({ switched: false, signed: false }); },
      switched: st.switched,
      sheetTitle: sel.current ? 'Done. Fidelidade renews on 2 Jan.' : st.signed ? "Done. You're moving to " + sel.name + '.' : 'Switching you to ' + sel.name,
      steps: (sel.current
        ? [['Renewal confirmed', 'Today'], ['New price: €42.50 a month', 'From 2 Jan'], ['Reminder before next renewal', 'Dec 2027']]
        : [[st.signed ? 'You signed the proposal' : 'You sign the proposal', st.signed ? 'Today' : 'Now'], ['We send it to ' + sel.name, 'Today'], ['We tell Fidelidade not to renew', 'This week'], ['New policy starts', '2 Jan']]
      ).map(function (s, i) {
        var done = sel.current ? 1 : (st.signed ? 2 : 0), on = i < done || i === done;
        return { n: i + 1, t: s[0], when: s[1], dot: on ? 'var(--cobalt)' : 'var(--surface-cloud)', dotInk: on ? 'var(--on-cobalt)' : 'var(--ink)', weight: i === done || (i === 0 && done) ? 700 : 500 };
      }),
      signed: st.signed, canUndo: !st.signed, needSign: !sel.current && !st.signed, isDone: !!sel.current || st.signed,
      signText: 'By signing, you ask ' + sel.name + ' for car insurance at ' + eur(sel.year) + ' a year from 2 Jan. Your car stays covered the whole time.',
      sign: function () { self.setState({ signed: true }); }
    };
  }
}
