/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/SignUpDesktop.dc.html.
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

    return {
      logoSize: 30,
      steps: steps(1),
      iconSize: 64
    };
  }
}
