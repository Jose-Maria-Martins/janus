/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/ReportCoveredDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { done: ['photos'] }; }
  renderVals() {
    var self = this, st = this.state;
    return {
      todo: [
        { id: 'photos', label: 'Take photos of the ceiling and walls' },
        { id: 'neighbour', label: "Save your neighbour's contact" }
      ].map(function (t) {
        var on = st.done.indexOf(t.id) >= 0;
        return {
          label: t.label, checked: on ? 'true' : 'false',
          bg: on ? 'var(--cobalt-soft)' : 'var(--surface)',
          ring: on ? 'none' : 'inset 0 0 0 1px var(--line)',
          boxBg: on ? 'var(--cobalt)' : 'var(--surface)',
          boxRing: on ? 'none' : 'inset 0 0 0 1.5px var(--line-strong)',
          flip: function () { var d = st.done.slice(), k = d.indexOf(t.id); if (k >= 0) d.splice(k, 1); else d.push(t.id); self.setState({ done: d }); }
        };
      })
    };
  }
}
