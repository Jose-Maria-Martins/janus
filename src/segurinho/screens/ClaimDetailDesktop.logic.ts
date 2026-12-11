/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/ClaimDetailDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { cal: false, files: [], sent: false }; }
  renderVals() {
    var self = this, st = this.state;
    var MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    var now = new Date(), soon = new Date(now.getTime() + 2 * 864e5);
    var CLAIMS = {
      window: {
        policy: 'Fidelidade car', num: 'FID-2026-31207', title: 'Smashed car window',
        day: now.getDate(), mon: MON[now.getMonth()], nextLabel: 'Your turn', next: 'Scan the police report and photos',
        pays: 'Fidelidade pays the glass', of: 'about €380', pct: '100%', note: 'Glass is covered with no deductible, so you pay nothing.',
        steps: [['Reported', 'Today', 'done'], ['Scan the police report and photos', 'You, here in the app', 'now'], ['We send it to Fidelidade', 'Straight after', 'next'], ['Glass fixed and paid', 'Usually within a week', 'next']],
        what: 'Your car window was smashed while the car was parked on the street in Arroios, Lisbon.'
      },
      leak: {
        policy: 'Tranquilidade home contents', num: 'SIN-2026-08841', title: 'Water leak from upstairs', cal: true,
        day: 15, mon: 'DEC', nextLabel: 'Next', next: 'Assessor visit, 9:00–13:00',
        pays: 'Tranquilidade pays €1,050', of: 'of €1,200', pct: '87.5%', note: 'You pay the first €150. Estimate, until the assessor confirms.',
        steps: [['Reported', '18 Nov 2026', 'done'], ['Tranquilidade confirmed cover', '20 Nov 2026', 'done'], ['Assessor visit', '15 Dec, 9:00–13:00', 'now'], ['Payment', 'Usually 10 days later', 'next']],
        what: 'A pipe burst in the flat upstairs on 17 Nov. Water stained the living-room ceiling and damaged the sofa and a rug. Home in Arroios, Lisbon.'
      },
      physio: {
        policy: 'Médis health', num: 'MED-2026-55102', title: 'Physiotherapy, 8 sessions',
        day: 14, mon: 'DEC', nextLabel: 'Next', next: 'Médis decides on your refund',
        pays: 'Médis pays back €256', of: 'of €320', pct: '80%', note: 'Your plan pays back 80% of each session. Estimate, until Médis confirms.',
        steps: [['Receipts and prescription sent', '2 Dec 2026', 'done'], ['Médis checks', 'Usually 10 days', 'now'], ['Refund to your bank', 'Usually 3 days later', 'next']],
        what: 'Eight sessions for lower back pain at a clinic in Alvalade, prescribed by your doctor in November.'
      },
      windscreen: {
        closed: true, policy: 'Fidelidade car', num: 'FID-2026-18433', title: 'Broken windscreen',
        day: 14, mon: 'OCT', nextLabel: 'Closed', next: 'Paid in 6 days, €0 for you',
        pays: 'Fidelidade paid €540', of: 'of €540', pct: '100%', note: 'Glass has no deductible on your policy, so you paid nothing.',
        steps: [['Reported', '8 Oct 2026'], ['Fidelidade confirmed cover', '9 Oct 2026'], ['Windscreen replaced', '12 Oct 2026'], ['Paid to the garage', '14 Oct 2026']],
        what: 'A stone thrown up by a lorry cracked the windscreen on the A1 near Santarém.'
      },
      dentist: {
        closed: true, policy: 'Médis health', num: 'MED-2026-41877', title: 'Dentist, filling',
        day: 6, mon: 'NOV', nextLabel: 'Closed', next: 'Paid back in 3 days',
        pays: 'Médis paid back €68', of: 'of €85', pct: '80%', note: 'You paid €17, the part your plan does not cover.',
        steps: [['Receipt sent', '3 Nov 2026'], ['Médis approved', '5 Nov 2026'], ['Paid to your bank', '6 Nov 2026']],
        what: 'A filling at your dentist in Saldanha. You sent the receipt as a photo.'
      },
      glasses: {
        closed: true, policy: 'Médis health', num: 'MED-2026-29310', title: 'New glasses',
        day: 23, mon: 'SEP', nextLabel: 'Closed', next: 'Paid back in 5 days',
        pays: 'Médis paid back €120', of: 'of €210', pct: '57%', note: 'Your plan pays up to €120 a year for glasses.',
        steps: [['Receipt and prescription sent', '18 Sep 2026'], ['Médis approved', '22 Sep 2026'], ['Paid to your bank', '23 Sep 2026']],
        what: 'New glasses after your eye test in September.'
      },
      bag: {
        closed: true, policy: 'Allianz travel', num: 'ALZ-2026-07764', title: 'Delayed bag in Rome',
        day: 31, mon: 'JUL', nextLabel: 'Closed', next: 'Paid in 9 days',
        pays: 'Allianz paid €150', of: 'of €150', pct: '100%', note: 'For clothes and toiletries while your bag was missing.',
        steps: [['Reported', '22 Jul 2026'], ['Receipts sent', '24 Jul 2026'], ['Allianz approved', '29 Jul 2026'], ['Paid to your bank', '31 Jul 2026']],
        what: 'Your bag reached Rome two days after you did. You bought clothes and toiletries in the meantime.'
      }
    };
    var where = typeof location !== 'undefined' ? location.hash.slice(1) : '';
    var c = CLAIMS[where] || CLAIMS.leak;
    var scan = c === CLAIMS.window;
    var chat = scan && typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('sg-window-report') : null;
    var sent = scan && (st.sent || !!chat);
    if (sent) {
      c = Object.assign({}, c, {
        day: soon.getDate(), mon: MON[soon.getMonth()], nextLabel: 'Next', next: 'Fidelidade replies',
        steps: [['Reported', 'Today', 'done'], chat ? ['Police report sent in chat', 'Today, no. ' + chat, 'done'] : ['Police report and photos scanned', 'Today', 'done'], ['Sent to Fidelidade', 'Today', 'done'], ['Fidelidade checks and pays the glass', 'Within 2 working days', 'now']]
      });
    }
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
    var files = st.files, reading = files.some(function (f) { return !f.read; });
    var steps = c.steps.map(function (s) { return { label: s[0], date: s[1], state: s[2] || 'done' }; });
    return {
      cl: { policy: c.policy, num: c.num, title: c.title, day: String(c.day), mon: c.mon, nextLabel: c.nextLabel, next: c.next, pays: c.pays, of: c.of, pct: c.pct, note: c.note, what: c.what },
      hasCal: !!c.cal,
      boxBg: c.closed ? 'var(--success-soft)' : 'var(--cobalt-soft)', boxInk: c.closed ? 'var(--success-ink)' : 'var(--link)',
      showScan: scan && !sent, sent: sent,
      hasFiles: files.length > 0, showPick: !files.length, reading: reading, allRead: files.length > 0 && !reading,
      sendLabel: 'Send ' + files.length + (files.length === 1 ? ' file' : ' files') + ' to Fidelidade',
      sentText: chat && !st.sent ? 'Claim ' + c.num + ', with police report no. ' + chat + '. Fidelidade replies within 2 working days.' : 'Claim ' + c.num + ', with ' + files.length + (files.length === 1 ? ' document' : ' documents') + '. Fidelidade replies within 2 working days.',
      files: files.map(function (f, i) {
        return { name: f.name, d: f.read ? TICK : DOC, status: f.read ? (i === 0 ? 'Read: police report, PSP Lisboa' : 'Read: photo of the damage') : 'Reading…',
          tileBg: f.read ? 'var(--success-soft)' : 'var(--surface)', tileInk: f.read ? 'var(--success-ink)' : 'var(--ink-muted)', statusInk: f.read ? 'var(--success-ink)' : 'var(--ink-muted)' };
      }),
      pickFiles: function (e) {
        var list = Array.prototype.slice.call(e.target.files || []);
        e.target.value = '';
        if (list.length) addFiles(list.map(function (f) { return f.name; }));
      },
      useSamples: function () { addFiles(['police-report-psp.pdf', 'window-close-up.jpg', 'glass-on-seat.jpg']); },
      send: function () { self.setState({ sent: true }); },
      calPressed: st.cal ? 'true' : 'false',
      calLabel: st.cal ? 'Added' : 'Add',
      calClass: st.cal ? 'sg-btn sg-btn-sm sg-btn-secondary' : 'sg-btn sg-btn-sm sg-btn-primary',
      toggleCal: function () { self.setState({ cal: !st.cal }); },
      steps: steps.map(function (s, i) {
        return Object.assign({}, s, {
          done: s.state === 'done',
          delay: (0.15 + i * 0.08) + 's',
          pulse: s.state === 'now' ? 'an-pulse' : '',
          dot: s.state === 'done' ? 'var(--cobalt)' : s.state === 'now' ? 'var(--sky)' : 'var(--surface)',
          ring: s.state === 'next' ? 'inset 0 0 0 2px var(--line-strong)' : 'none',
          line: i === steps.length - 1 ? 'transparent' : (s.state === 'done' ? 'var(--cobalt)' : 'var(--line)'),
          weight: s.state === 'now' ? 700 : 500,
          color: s.state === 'next' ? 'var(--ink-subtle)' : 'var(--ink)'
        });
      })
    };
  }
}
