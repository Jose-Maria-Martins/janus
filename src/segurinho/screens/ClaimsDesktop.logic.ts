/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/ClaimsDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  renderVals() {
    var CAR = 'M3 13l2-6h14l2 6v5H3zM3 13h18M7 18v2M17 18v2',
      HEALTH = 'M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z',
      DROP = 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z',
      BAG = 'M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M4 7h16v12H4zM9 7v12M15 7v12';
    var MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'], now = new Date();
    var open = [
      ['/claims/open#physio', 'Physiotherapy, 8 sessions', 'Médis is checking your receipts', 'Step 2 of 3', HEALTH],
      ['/claims/open#leak', 'Water leak from upstairs', 'Tranquilidade, assessor on 15 Dec', 'Step 3 of 4', DROP]
    ];
    var closed = [
      ['/claims/open#windscreen', 'Broken windscreen', 'Fidelidade paid in 6 days', '€0 for you', CAR],
      ['/claims/open#dentist', 'Dentist, filling', 'Médis paid back €68 in 3 days', '€68 back', HEALTH],
      ['/claims/open#glasses', 'New glasses', 'Médis paid back €120 in 5 days', '€120 back', HEALTH],
      ['/claims/open#bag', 'Delayed bag in Rome', 'Allianz paid €150 in 9 days', '€150 back', BAG]
    ];
    function row(isOpen, start) {
      return function (c, i) {
        return { href: c[0], title: c[1], sub: c[2], badge: c[3], d: c[4], delay: (start + i * 0.06) + 's',
          badgeClass: isOpen ? 'sg-badge sg-badge-info' : 'sg-badge sg-badge-success',
          tileBg: isOpen ? 'var(--cobalt-soft)' : 'var(--success-soft)', tileInk: isOpen ? 'var(--link)' : 'var(--success-ink)' };
      };
    }
    return { day: String(now.getDate()), mon: MON[now.getMonth()], open: open.map(row(true, 0.12)), closed: closed.map(row(false, 0.24)) };
  }
}
