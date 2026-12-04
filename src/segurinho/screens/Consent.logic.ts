/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/Consent.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  renderVals() {
    var rows = [
      ['M12 15V4M7 9l5-5 5 5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4', 'We fetch your policies', 'From the insurers you ticked, so you never dig through email.'],
      ['M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6', 'We explain them', 'What is covered and what is not, citing the clause.'],
      ['M7 4 3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7', 'We look for better deals', 'Before every renewal, and we handle the switch if you say so.']
    ];
    return {
      can: rows.map(function (r, i) { return { d: r[0], title: r[1], text: r[2], delay: (0.05 + i * 0.08) + 's' }; })
    };
  }
}
