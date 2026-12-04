/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/BuyDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { cancelled: false }; }
  renderVals() {
    var self = this, st = this.state;
    function who(w) {
      return { t: w[0], who: w[1], color: w[1] === 'Both' ? 'var(--danger-ink)' : 'var(--ink-muted)' };
    }
    return {
      active: !st.cancelled,
      done: st.cancelled,
      cancel: function () { self.setState({ cancelled: true }); },
      undo: function () { self.setState({ cancelled: false }); },
      rows: [
        ['Medical costs up to €30,000', 'Both'],
        ['Lost luggage', 'Both'],
        ['Flight delays', 'Visa only'],
        ['Cancellation up to €1,000', 'Allianz only']
      ].map(who)
    };
  }
}
