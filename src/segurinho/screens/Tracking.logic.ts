/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/Tracking.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  renderVals() {
    var LOGOS = { TR: '/segurinho/img/757e6428f7.png', AL: '/segurinho/img/f9811e77c6.png' };
    var PH = { FI: ['var(--success-ink)', 'M12 3l9 9-9 9-9-9z'], MD: ['var(--sky-deep)', 'M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z'], ZU: ['var(--ink)', 'M12 4l8 15H4z'], LU: ['var(--link)', 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z'], MC: ['var(--ink-body)', 'M4 6h16v5H4zM4 14h10v5H4z'] };
    var PHX = ['var(--ink-muted)', 'M6 6h12v12H6z'];
    return {
      rows: [
        { ini: 'FI', name: 'Fidelidade', sub: 'Car, arrived in 40 s', done: true },
        { ini: 'TR', name: 'Tranquilidade', sub: 'Home contents, arrived in 1 min', done: true },
        { ini: 'AL', name: 'Allianz', sub: 'Travel, arrived in 2 min', done: true },
        { ini: 'MD', name: 'Médis', sub: 'Health, asked by a person today', done: false }
      ].map(function (r, i) { return Object.assign({}, r, { logo: LOGOS[r.ini] || '', hasLogo: !!LOGOS[r.ini], noLogo: !LOGOS[r.ini], phBg: (PH[r.ini] || PHX)[0], phD: (PH[r.ini] || PHX)[1], logoW: '100%', waiting: !r.done, delay: (0.4 + i * 0.25) + 's' }); })
    };
  }
}
