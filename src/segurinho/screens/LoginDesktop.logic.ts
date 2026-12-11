/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/LoginDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  renderVals() {
    return { logoSize: 30, iconSize: 64, email: 'aurelian@segurinho.pt', password: 'segurinho-demo' };
  }
}
