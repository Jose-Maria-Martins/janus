/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/ConsentDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { signed: false, agree: false }; }
  renderVals() {
    var self = this, st = this.state;
    var pad = self.pad || (self.pad = { on: false, n: 0 });
    function at(e) {
      var c = e.currentTarget, r = c.getBoundingClientRect();
      return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height];
    }
    var clauses = [
      ['What we do', 'You choose segurinho as your insurance broker. We can ask your insurers for copies of your policies, payment receipts and past claims.'],
      ["What we don't do", 'We never buy, switch or cancel a policy without your yes in the app.'],
      ['Your data', "We only use your data to look after your insurance. We don't sell it, and you can ask us to delete it at any time."],
      ['Ending it', 'Cancel the agreement any time in the app. We stop contacting your insurers within 2 working days.']
    ];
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
      clauses: clauses.map(function (c, i) { return { n: (i + 1) + '. ' + c[0], text: c[1] }; }),
      padDown: function (e) {
        var c = e.currentTarget, x = c.getContext('2d'), p = at(e);
        e.preventDefault();
        x.lineWidth = 4; x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = getComputedStyle(c).color;
        x.beginPath(); x.moveTo(p[0], p[1]);
        pad.on = true;
        if (c.setPointerCapture) c.setPointerCapture(e.pointerId);
      },
      padMove: function (e) {
        if (!pad.on) return;
        var x = e.currentTarget.getContext('2d'), p = at(e);
        x.lineTo(p[0], p[1]); x.stroke();
        pad.n += 1;
      },
      padUp: function () {
        pad.on = false;
        if (pad.n > 0 && !self.state.signed) self.setState({ signed: true });
      },
      clearPad: function () {
        var c = document.getElementById('sign-pad');
        if (c) c.getContext('2d').clearRect(0, 0, c.width, c.height);
        pad.n = 0;
        self.setState({ signed: false });
      },
      padHint: st.signed ? 'Signed' : 'Sign here with your finger or mouse',
      padHintInk: st.signed ? 'var(--success-ink)' : 'var(--ink-muted)',
      agreeChecked: st.agree ? 'true' : 'false',
      agreeBg: st.agree ? 'var(--cobalt)' : 'var(--surface)',
      agreeRing: st.agree ? 'none' : 'inset 0 0 0 1.5px var(--line-strong)',
      flipAgree: function () { self.setState({ agree: !self.state.agree }); },
      canSend: st.signed && st.agree, cantSend: !(st.signed && st.agree),
      sendNote: st.signed && st.agree ? "We'll send it to your insurers and ask for your documents." : 'Sign and tick the box to send it.',
      can: rows.map(function (r, i) { return { d: r[0], title: r[1], text: r[2], delay: (0.05 + i * 0.08) + 's' }; })
    };
  }
}
