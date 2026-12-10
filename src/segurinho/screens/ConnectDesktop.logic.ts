/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/ConnectDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { opt: 'a', files: [] }; }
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
    var opts = [
      { id: 'a', title: 'Find them for me', sub: "Give us your NIF, we'll find the rest.", cta: 'Continue', d: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5M8 11h6M11 8v6' },
      { id: 'b1', title: 'Upload PDFs or photos', sub: 'Got the papers? We read them and check.', cta: 'Choose files', d: 'M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z' },
      { id: 'b2', title: 'Tell us what you have', sub: 'Pick insurers and policy types from a list.', cta: 'Continue', d: 'M9 4h6v3H9zM7 5H5v16h14V5h-2M9 12h6M9 16h4' }
    ];
    var cur = opts.filter(function (o) { return o.id === st.opt; })[0];
    var GUESS = [['Car', 'Fidelidade'], ['Home contents', 'Tranquilidade'], ['Travel', 'Allianz'], ['Health', 'Médis']];
    var DOC = 'M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6', TICK = 'M5 12.5l4.5 4.5L19 7';
    function addFiles(names) {
      var start = self.state.files.length;
      self.setState({ files: self.state.files.concat(names.map(function (n) { return { name: n, read: false }; })) });
      names.forEach(function (n, k) {
        setTimeout(function () {
          self.setState({ files: self.state.files.map(function (f, i) { return i === start + k ? { name: f.name, read: true } : f; }) });
        }, 900 + k * 600);
      });
    }
    var files = st.files, up = st.opt === 'b1';
    var reading = files.some(function (f) { return !f.read; });
    return {
      logoSize: 30,
      steps: steps(2),
      cta: cur.cta,
      isUpload: up, notUpload: !up, noFiles: !files.length, hasFiles: files.length > 0,
      showPick: up && !files.length, reading: up && reading, allRead: up && files.length > 0 && !reading,
      doneLabel: 'Continue with ' + files.length + (files.length === 1 ? ' policy' : ' policies'),
      files: files.map(function (f, i) {
        var g = GUESS[i % GUESS.length];
        return { name: f.name, d: f.read ? TICK : DOC, status: f.read ? 'Read: ' + g[0] + ', ' + g[1] : 'Reading…',
          tileBg: f.read ? 'var(--success-soft)' : 'var(--surface)', tileInk: f.read ? 'var(--success-ink)' : 'var(--ink-muted)', statusInk: f.read ? 'var(--success-ink)' : 'var(--ink-muted)' };
      }),
      pickFiles: function (e) {
        var list = Array.prototype.slice.call(e.target.files || []);
        e.target.value = '';
        if (list.length) addFiles(list.map(function (f) { return f.name; }));
      },
      useSamples: function () { addFiles(['fidelidade-car-2025.pdf', 'tranquilidade-home.pdf', 'allianz-travel.jpg']); },
      options: opts.map(function (o, i) {
        var on = st.opt === o.id;
        return {
          title: o.title, sub: o.sub, d: o.d,
          delay: (0.05 + i * 0.07) + 's',
          checked: on ? 'true' : 'false',
          bg: on ? 'var(--cobalt-soft)' : 'var(--surface-cloud)',
          ring: on ? 'inset 0 0 0 2px var(--cobalt)' : 'none',
          tileBg: on ? 'var(--cobalt)' : 'var(--surface)',
          tileInk: on ? 'var(--on-cobalt)' : 'var(--link)',
          radio: on ? 'inset 0 0 0 2px var(--cobalt)' : 'inset 0 0 0 2px var(--line-strong)',
          dot: on ? 'var(--cobalt)' : 'transparent',
          pick: function () { self.setState({ opt: o.id }); }
        };
      })
    };
  }
}
