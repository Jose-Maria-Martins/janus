/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/PoliciesDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  renderVals() {
    var policies = [
      { m: 38, name: 'Car', href: '/policies/open#car', sub: 'Fidelidade, renews 2 Jan', flag: 'Up €54', tileBg: 'var(--cobalt-soft)', tileInk: 'var(--link)', d: 'M3 13l2-6h14l2 6v5H3zM3 13h18M7 18v2M17 18v2' },
      { m: 4, name: 'Travel', href: '/policies/open#travel', sub: 'Allianz, renews 15 Feb', flag: 'Paying twice', tileBg: 'var(--sky-soft)', tileInk: 'var(--sky-deep)', d: 'M2 16l20-8-6 13-4-6zM12 15l-2 5' },
      { m: 9, name: 'Home contents', href: '/policies/open#home', sub: 'Tranquilidade, renews 1 Mar', flag: '', tileBg: 'var(--success-soft)', tileInk: 'var(--success-ink)', d: 'M3 10.5 12 3l9 7.5V20H3zM9 20v-6h6v6' },
      { m: 32, name: 'Health', href: '/policies/open#health', sub: 'Médis, renews 1 Jun', flag: '', tileBg: 'var(--cobalt-tint)', tileInk: 'var(--ink)', d: 'M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z' }
    ];
    return {
      policies: policies.map(function (p, i) {
        return Object.assign({}, p, { price: '€' + p.m, hasFlag: !!p.flag, delay: (0.08 + i * 0.06) + 's' });
      })
    };
  }
}
