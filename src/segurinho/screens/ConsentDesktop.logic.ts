/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/ConsentDesktop.dc.html.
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
    var rows = [
      ['M12 15V4M7 9l5-5 5 5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4', 'We fetch your policies', 'From the insurers you ticked, so you never dig through email.'],
      ['M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6', 'We explain them', 'What is covered and what is not, citing the clause.'],
      ['M7 4 3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7', 'We look for better deals', 'Before every renewal, and we handle the switch if you say so.']
    ];
    return {
      logoSize: 30,
      steps: steps(4),
      can: rows.map(function (r, i) { return { d: r[0], title: r[1], text: r[2], delay: (0.05 + i * 0.08) + 's' }; })
    };
  }
}
