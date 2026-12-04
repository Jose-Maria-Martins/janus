/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/Insurers.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { ticked: ['FI', 'TR', 'AL', 'MD'] }; }
  renderVals() {
    var self = this, st = this.state;
    var LOGOS = { TR: '/segurinho/img/757e6428f7.png', AL: '/segurinho/img/f9811e77c6.png', AG: '/segurinho/img/0b754a2022.png', GE: '/segurinho/img/72bcf94d78.png' };
    var PH = { FI: ['var(--success-ink)', 'M12 3l9 9-9 9-9-9z'], MD: ['var(--sky-deep)', 'M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z'], ZU: ['var(--ink)', 'M12 4l8 15H4z'], LU: ['var(--link)', 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z'], MC: ['var(--ink-body)', 'M4 6h16v5H4zM4 14h10v5H4z'] };
    var PHX = ['var(--ink-muted)', 'M6 6h12v12H6z'];
    var LOGOW = { AG: '78%', GE: '80%' };
    var ins = [['FI', 'Fidelidade'], ['TR', 'Tranquilidade'], ['AL', 'Allianz'], ['AG', 'Ageas'], ['MD', 'Médis'], ['GE', 'Generali'], ['ZU', 'Zurich'], ['LU', 'Lusitania'], ['MC', 'Multicare']];
    var n = st.ticked.length;
    return {
      cta: n ? 'Continue with ' + n + (n === 1 ? ' insurer' : ' insurers') : 'Skip for now',
      insurers: ins.map(function (i, k) {
        var on = st.ticked.indexOf(i[0]) >= 0;
        return {
          ini: i[0], name: i[1], on: on, logo: LOGOS[i[0]] || '', hasLogo: !!LOGOS[i[0]], noLogo: !LOGOS[i[0]], phBg: (PH[i[0]] || PHX)[0], phD: (PH[i[0]] || PHX)[1], logoW: LOGOW[i[0]] || '100%',  pressed: on ? 'true' : 'false',
          delay: (k * 0.03) + 's',
          bg: on ? 'var(--cobalt-soft)' : 'var(--surface-cloud)',
          ring: on ? 'inset 0 0 0 2px var(--cobalt)' : 'none',
          flip: function () {
            var t = st.ticked.slice(), j = t.indexOf(i[0]);
            if (j >= 0) t.splice(j, 1); else t.push(i[0]);
            self.setState({ ticked: t });
          }
        };
      })
    };
  }
}
