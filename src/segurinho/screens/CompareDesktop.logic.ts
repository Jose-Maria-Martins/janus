/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/CompareDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { pick: 1, switched: false, signed: false }; }
  renderVals() {
    var self = this, st = this.state;
    function eur(n) { return '€' + n.toLocaleString('en-GB', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
    var LOGOS = { TR: '/segurinho/img/757e6428f7.png', AL: '/segurinho/img/f9811e77c6.png', AG: '/segurinho/img/0b754a2022.png', GE: '/segurinho/img/72bcf94d78.png' };
    var PH = { FI: ['var(--success-ink)', 'M12 3l9 9-9 9-9-9z'], MD: ['var(--sky-deep)', 'M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z'], ZU: ['var(--ink)', 'M12 4l8 15H4z'], LU: ['var(--link)', 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z'], MC: ['var(--ink-body)', 'M4 6h16v5H4zM4 14h10v5H4z'] };
    var PHX = ['var(--ink-muted)', 'M6 6h12v12H6z'];
    var LOGOW = { AG: '78%', GE: '80%' };
    var offers = [
      { ini: 'FI', name: 'Fidelidade', year: 510, current: true },
      { ini: 'AG', name: 'Ageas', year: 432 },
      { ini: 'AL', name: 'Allianz', year: 468 },
      { ini: 'TR', name: 'Tranquilidade', year: 492 }
    ];
    var rank = { y: 2, p: 1, n: 0 };
    var rows = [
      ['Damage to other people', [['y', 'Up to €6.45M'], ['y', 'Up to €6.45M'], ['y', 'Up to €6.45M'], ['y', 'Up to €6.45M']]],
      ['Broken glass', [['y', 'No deductible'], ['y', 'No deductible'], ['p', 'You pay €50'], ['y', 'No deductible']]],
      ['Towing', [['y', 'Up to 150 km'], ['p', 'Up to 100 km'], ['y', 'No limit'], ['y', 'Up to 150 km']]],
      ['Legal help', [['y', 'Up to €5,000'], ['y', 'Up to €5,000'], ['n', 'Not included'], ['p', 'Up to €3,000']]],
      ['Replacement car', [['n', 'Not included'], ['y', '5 days'], ['n', 'Not included'], ['n', 'Not included']]]
    ];
    var k = st.pick, sel = offers[k], save = 510 - sel.year;
    var diffs = [], same = [];
    rows.forEach(function (r) {
      var a = r[1][0], b = r[1][k];
      if (a[1] === b[1]) { same.push(r[0].toLowerCase()); return; }
      var better = rank[b[0]] > rank[a[0]] || (b[0] === a[0] && b[1] === 'No limit');
      diffs.push({
        label: r[0], from: a[1], to: b[1], sr: better ? 'Better:' : 'Less cover:',
        bg: better ? 'var(--success-soft)' : 'var(--danger-soft)',
        ink: better ? 'var(--success-ink)' : 'var(--danger-ink)',
        icon: better ? 'M12 19V5M6 11l6-6 6 6' : 'M12 5v14M6 13l6 6 6-6'
      });
    });
    return {
      offers: offers.map(function (o, j) {
        var on = j === k, s = 510 - o.year, best = j === 1;
        return {
          ini: o.ini, name: o.name, year: eur(o.year), month: eur(Math.round(o.year / 12 * 100) / 100),
          tag: o.current ? 'Your policy' : 'Save ' + eur(s) + ' a year' + (best ? ', best price' : ''),
          tagColor: o.current ? 'var(--ink-muted)' : 'var(--success-ink)',
          checked: on ? 'true' : 'false',
          bg: on ? 'var(--surface)' : 'var(--surface-cloud)',
          ring: on ? 'inset 0 0 0 2px var(--cobalt), 0 16px 36px rgba(11,19,43,0.12)' : 'none',
          tileBg: LOGOS[o.ini] ? 'var(--white)' : (on ? 'var(--cobalt)' : 'var(--surface)'), tileRing: LOGOS[o.ini] ? 'inset 0 0 0 1px var(--line)' : 'none', logo: LOGOS[o.ini] || '', hasLogo: !!LOGOS[o.ini], noLogo: !LOGOS[o.ini], phBg: (PH[o.ini] || PHX)[0], phD: (PH[o.ini] || PHX)[1], logoW: LOGOW[o.ini] || (o.ini === 'AL' ? '78%' : '100%'), 
          tileInk: on ? 'var(--on-cobalt)' : 'var(--ink)',
          dotBg: on ? 'var(--cobalt)' : 'var(--surface)',
          dotRing: on ? 'none' : 'inset 0 0 0 1.5px var(--line-strong)',
          delay: (j * 0.06) + 's',
          pick: function () { self.setState({ pick: j, switched: false, signed: false }); }
        };
      }),
      diffTitle: sel.current ? 'Keeping Fidelidade' : 'What changes with ' + sel.name,
      hasDiffs: diffs.length > 0,
      diffs: diffs,
      sameLine: sel.current ? 'Your cover stays the same. Only the price goes up.' : (same.length ? 'Stays the same: ' + same.join(', ') + '.' : ''),
      notSwitched: !st.switched,
      switched: st.switched,
      summary: sel.current ? 'Stay with Fidelidade for €510 a year' : 'Switch to ' + sel.name + ' and save ' + eur(save) + ' a year',
      summarySub: sel.current ? 'Your policy renews on 2 Jan at the new price.' : 'We handle the switch and tell Fidelidade not to renew. Nothing changes until you say yes.',
      cta: sel.current ? 'Keep Fidelidade' : 'Switch to ' + sel.name,
      confirm: function () { self.setState({ switched: true, signed: false }); },
      undo: function () { self.setState({ switched: false, signed: false }); },
      switchTitle: sel.current ? 'Done. Your policy renews on 2 Jan.' : st.signed ? "Done. You're moving to " + sel.name + '. New policy starts 2 Jan.' : 'Switching to ' + sel.name + '. One step left.',
      steps: (sel.current
        ? [['Renewal confirmed', 'Today'], ['New price: €42.50 a month', 'From 2 Jan'], ['Reminder before next renewal', 'Dec 2027']]
        : [[st.signed ? 'You signed the proposal' : 'You sign the proposal', st.signed ? 'Today' : 'Now'], ['We send it to ' + sel.name, 'Today'], ['We tell Fidelidade not to renew', 'This week'], ['New policy starts', '2 Jan']]
      ).map(function (s, i) {
        var done = sel.current ? 1 : (st.signed ? 2 : 0), on = i < done || i === done;
        return { n: i + 1, t: s[0], when: s[1], dot: on ? 'var(--cobalt)' : 'var(--sky-deep)', dotInk: on ? 'var(--on-cobalt)' : 'var(--ink)', weight: i === done || (i === 0 && done) ? 700 : 500 };
      }),
      signed: st.signed, canUndo: !st.signed, needSign: !sel.current && !st.signed, isDone: !!sel.current || st.signed,
      signText: 'By signing, you ask ' + sel.name + ' for car insurance at ' + eur(sel.year) + ' a year from 2 Jan. Your car stays covered the whole time.',
      sign: function () { self.setState({ signed: true }); }
    };
  }
}
