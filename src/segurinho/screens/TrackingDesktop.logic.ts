/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/TrackingDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  renderVals() {
    var self = this, st = this.state;
    var STEPS = [
      ['Your account', 'Apple, Google or email'],
      ['How we get your policies', 'NIF, files or a list'],
      ['Your insurers', 'Who sends you letters'],
      ['Your OK', 'Sign the broker agreement']
    ];
    function steps(cur) {
      return STEPS.map(function (s, i) {
        var n = i + 1, done = n < cur, now = n === cur;
        return {
          n: n, label: s[0], sub: s[1], done: done, notDone: !done,
          current: now ? 'step' : 'false',
          bg: now ? 'var(--surface)' : 'transparent',
          shadow: now ? '0 8px 24px rgba(11,19,43,0.08)' : 'none',
          dot: done ? 'var(--cobalt)' : now ? 'var(--cobalt-soft)' : 'transparent',
          dotInk: done ? 'var(--on-cobalt)' : now ? 'var(--link)' : 'var(--ink-muted)',
          ring: done || now ? 'none' : 'inset 0 0 0 2px var(--line-strong)',
          weight: now ? 700 : 600,
          color: n > cur ? 'var(--ink-muted)' : 'var(--ink)'
        };
      });
    }
    var LOGOS = { TR: '/segurinho/tranquilidade.png', AL: '/segurinho/allianz.png', AG: '/segurinho/ageas.png', GE: '/segurinho/generali.png' };
    var LOGOW = { AG: '78%', GE: '80%' };
    var PH = { FI: ['var(--success-ink)', 'M12 3l9 9-9 9-9-9z'], MD: ['var(--sky-deep)', 'M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z'], ZU: ['var(--ink)', 'M12 4l8 15H4z'], LU: ['var(--link)', 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z'], MC: ['var(--ink-body)', 'M4 6h16v5H4zM4 14h10v5H4z'] };
    var PHX = ['var(--ink-muted)', 'M6 6h12v12H6z'];
    function logo(id) { var p = PH[id] || PHX; return { logo: LOGOS[id] || '', hasLogo: !!LOGOS[id], noLogo: !LOGOS[id], logoW: LOGOW[id] || '100%', phBg: p[0], phD: p[1] }; }
    return {
      logoSize: 30,
      steps: steps(5),
      rows: [
        { id: 'FI', name: 'Fidelidade', sub: 'Car, arrived in 40 s', done: true },
        { id: 'TR', name: 'Tranquilidade', sub: 'Home contents, arrived in 1 min', done: true },
        { id: 'AL', name: 'Allianz', sub: 'Travel, arrived in 2 min', done: true },
        { id: 'MD', name: 'Médis', sub: 'Health, asked by a person today', done: false }
      ].map(function (r, i) { return Object.assign(logo(r.id), r, { waiting: !r.done, delay: (0.4 + i * 0.25) + 's' }); })
    };
  }
}
