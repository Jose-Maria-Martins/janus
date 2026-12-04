/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/Connect.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { opt: 'a' }; }
  renderVals() {
    var self = this, st = this.state;
    var opts = [
      { id: 'a', title: 'Find them for me', sub: "Give us your NIF, we'll find the rest.", cta: 'Continue', d: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5M8 11h6M11 8v6' },
      { id: 'b1', title: 'Upload PDFs or photos', sub: 'Got the papers? We read them and check.', cta: 'Choose files', d: 'M4 8h3l2-3h6l2 3h3v11H4zM12 17a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z' },
      { id: 'b2', title: 'Tell us what you have', sub: 'Pick insurers and policy types from a list.', cta: 'Continue', d: 'M9 4h6v3H9zM7 5H5v16h14V5h-2M9 12h6M9 16h4' }
    ];
    var cur = opts.filter(function (o) { return o.id === st.opt; })[0];
    return {
      cta: cur.cta,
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
