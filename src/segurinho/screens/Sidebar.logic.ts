/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/Sidebar.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  renderVals() {
    var cur = this.props.current ?? 'home';
    var items = [
      { id: 'home', label: 'Home', href: '/', d: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z' },
      { id: 'policies', label: 'Policies', href: '/policies', d: 'M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 13h6M9 17h6' },
      { id: 'claims', label: 'Claims', href: '/claims', d: 'M9 4h6v3H9zM7 5H5v16h14V5h-2M9 12h6M9 16h4' },
      { id: 'chat', label: 'Chat', href: '/#chat', d: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z' },
      { id: 'profile', label: 'Profile', href: '/profile', d: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6 8-6s8 2 8 6' }
    ];
    return {
      logoSize: 30,
      items: items.map(function (t) {
        var on = t.id === cur;
        return Object.assign({}, t, {
          current: on ? 'page' : 'false',
          bg: on ? 'var(--cobalt-soft)' : 'transparent',
          color: on ? 'var(--link)' : 'var(--ink-body)',
          weight: on ? 700 : 500
        });
      })
    };
  }
}
