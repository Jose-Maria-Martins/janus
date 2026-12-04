/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/WelcomeDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  renderVals() {
    var rows = [
      ['M4 4h11l5 5v11H4zM15 4v5h5M8 13h8M8 17h5', 'All your policies in one place', 'From every insurer, in one app'],
      ['M14 3H6v18h12V7zM14 3v4h4M9 14l2 2 4-4', "Know what you're covered for", 'In plain words, with the exact clause'],
      ['M8 8h12v12H8zM4 16V4h12', 'Stop paying twice', 'We spot double cover and better prices'],
      ['M6 9a6 6 0 1 1 12 0c0 6 2.5 8 2.5 8h-17S6 15 6 9zM10 20a2 2 0 0 0 4 0', 'Never miss a renewal', 'A heads-up 30 days before each one']
    ];
    return {
      logoSize: 36,
      pains: rows.map(function (r, i) { return { d: r[0], title: r[1], text: r[2], delay: (0.5 + i * 0.08) + 's' }; })
    };
  }
}
