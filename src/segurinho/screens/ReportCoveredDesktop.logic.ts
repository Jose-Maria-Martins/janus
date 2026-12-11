/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/ReportCoveredDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { step: 1, kind: null, when: 'today', done: [] }; }
  renderVals() {
    var self = this, st = this.state;
    var KINDS = [
      { id: 'water', label: 'Water damage at home', sub: 'A leak, a burst pipe, water from upstairs', d: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z', tileBg: 'var(--sky-soft)', tileInk: 'var(--sky-deep)' },
      { id: 'theft', label: 'Something stolen from home', sub: 'A break-in, or things gone missing', d: 'M3 10.5 12 3l9 7.5V20H3zM9 20v-6h6v6', tileBg: 'var(--success-soft)', tileInk: 'var(--success-ink)' },
      { id: 'crash', label: 'Car accident', sub: 'You hit something, or someone hit you', d: 'M3 13l2-6h14l2 6v5H3zM3 13h18M7 18v2M17 18v2', tileBg: 'var(--cobalt-soft)', tileInk: 'var(--link)' },
      { id: 'glass', label: 'Broken car window', sub: 'Windscreen, windows or rear window', d: 'M4 6h16v12H4zM10 6l2 5-3 7', tileBg: 'var(--cobalt-tint)', tileInk: 'var(--ink)' },
      { id: 'other', label: 'Something else', sub: "We'll look at it with you", d: 'M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01', tileBg: 'var(--surface-cloud)', tileInk: 'var(--ink-muted)' }
    ];
    var WHENS = [['today', 'Today'], ['yesterday', 'Yesterday'], ['week', 'This week'], ['earlier', 'Earlier']];
    var R = {
      water: { tone: 'yes', title: "Yes, you're covered.", text: 'Water coming from another flat is covered by your Tranquilidade contents policy.', tiles: [['They pay up to', '€15,000'], ['You pay the first', '€150']], clause: 'Art. 3.1: Water damage', policy: '/policies/open#home', insurer: 'Tranquilidade', policyName: 'Home contents', cta: 'link',
        todo: [['photos', 'Take photos of the ceiling and walls'], ['neighbour', "Save your neighbour's contact"]] },
      theft: { tone: 'yes', title: "Yes, you're covered.", text: 'Things stolen from your flat are covered by your Tranquilidade contents policy, up to €2,500 each.', tiles: [['They pay up to', '€2,500'], ['You pay the first', '€150']], clause: 'Art. 3.4: Theft', policy: '/policies/open#home', insurer: 'Tranquilidade', policyName: 'Home contents', cta: 'send',
        todo: [['police', 'Report it to the police within 24 hours'], ['list', 'Make a list of what was taken']] },
      crash: { tone: 'part', title: 'Partly covered.', text: 'Damage to the other car and to people is covered by your Fidelidade car policy. Repairs to your own car are not.', tiles: [['Other side, up to', '€6.4m'], ['Your own car', 'Not paid']], clause: 'Art. 4: Third-party liability', policy: '/policies/open#car', insurer: 'Fidelidade', policyName: 'Car', cta: 'send',
        todo: [['form', 'Fill in the accident form with the other driver'], ['photos', 'Take photos of both cars']] },
      glass: { tone: 'yes', title: "Yes, you're covered.", text: 'Broken glass is covered by your Fidelidade car policy, with nothing for you to pay.', tiles: [['They pay', 'All of it'], ['You pay', '€0']], clause: 'Art. 9: Broken glass', policy: '/policies/open#car', insurer: 'Fidelidade', policyName: 'Car', cta: 'send',
        todo: [['photos', 'Take a photo of the broken glass'], ['safe', "Don't drive if the crack blocks your view"]] },
      other: { tone: 'ask', title: "Let's look at it together.", text: "We can't tell which policy covers this, and we won't guess. Rita, from our team, will check and reply within the hour on working days.", tiles: [], clause: '', policy: '', insurer: '', policyName: '', cta: 'talk', todo: [] }
    };
    var TONE = { yes: ['var(--sky)', 'var(--on-sky)', 'M5 12.5l4.5 4.5L19 7'], part: ['var(--cobalt)', 'var(--on-cobalt)', 'M12 7v6M12 17h.01'], ask: ['var(--surface-cloud)', 'var(--ink)', 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z'] };
    var r = R[st.kind] || R.other, tone = TONE[r.tone];
    var kind = KINDS.filter(function (k) { return k.id === st.kind; })[0];
    var when = WHENS.filter(function (w) { return w[0] === st.when; })[0];
    return {
      isStep1: st.step === 1, notStep1: st.step !== 1, isStep2: st.step === 2, isStep3: st.step === 3,
      stepN: st.step, stepLabel: 'Step ' + st.step + ' of 4', bar: (st.step * 25) + '%',
      back: function () { self.setState({ step: st.step - 1 }); },
      kinds: KINDS.map(function (k, i) {
        var on = k.id === st.kind;
        return { label: k.label, sub: k.sub, d: k.d, tileBg: k.tileBg, tileInk: k.tileInk, checked: on ? 'true' : 'false',
          bg: on ? 'var(--cobalt-soft)' : 'var(--surface)', ring: on ? 'inset 0 0 0 2px var(--cobalt)' : 'inset 0 0 0 1px var(--line)', delay: (i * 0.04) + 's',
          pick: function () { self.setState({ kind: k.id, done: [] }); } };
      }),
      whens: WHENS.map(function (w) {
        var on = w[0] === st.when;
        return { label: w[1], checked: on ? 'true' : 'false', bg: on ? 'var(--cobalt)' : 'var(--surface)', color: on ? 'var(--on-cobalt)' : 'var(--ink)', ring: on ? 'none' : 'inset 0 0 0 1px var(--line)',
          pick: function () { self.setState({ when: w[0] }); } };
      }),
      cantNext: !st.kind, nextLabel: st.kind ? 'Check my cover' : 'Pick what happened',
      next: function () { if (st.kind) self.setState({ step: 2 }); },
      iconBg: tone[0], iconInk: tone[1], iconD: tone[2], title: r.title, text: r.text,
      hasTiles: r.tiles.length > 0,
      tiles: r.tiles.map(function (t, i) { return { k: t[0], v: t[1], bg: i ? 'var(--surface-cloud)' : 'var(--sky-soft)', ink: i ? 'var(--ink-muted)' : 'var(--sky-deep)' }; }),
      hasClause: !!r.clause, clause: r.clause, policy: r.policy || '/policies/open',
      hasTodo: r.todo.length > 0,
      todo: r.todo.map(function (t) {
        var on = st.done.indexOf(t[0]) >= 0;
        return {
          label: t[1], checked: on ? 'true' : 'false',
          bg: on ? 'var(--cobalt-soft)' : 'var(--surface)',
          ring: on ? 'none' : 'inset 0 0 0 1px var(--line)',
          boxBg: on ? 'var(--cobalt)' : 'var(--surface)',
          boxRing: on ? 'none' : 'inset 0 0 0 1.5px var(--line-strong)',
          flip: function () { var d = st.done.slice(), k = d.indexOf(t[0]); if (k >= 0) d.splice(k, 1); else d.push(t[0]); self.setState({ done: d }); }
        };
      }),
      ctaLink: r.cta === 'link', ctaSend: r.cta === 'send', ctaTalk: r.cta === 'talk', notTalk: r.cta !== 'talk',
      claimHref: '/claims/open', sendLabel: 'Send to ' + (r.insurer || 'us'),
      send: function () { self.setState({ step: 3 }); },
      sentTitle: 'Sent to ' + r.insurer + '.',
      summary: [['What happened', kind ? kind.label : ''], ['When', when ? when[1] : ''], ['Policy', r.policyName + ', ' + r.insurer]].map(function (s, i) {
        return { k: s[0], v: s[1], border: i ? '1px solid var(--line)' : '0' };
      })
    };
  }
}
