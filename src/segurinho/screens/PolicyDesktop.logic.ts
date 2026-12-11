/* oxlint-disable */
// @ts-nocheck: the mockup's own screen logic, kept as written in plain JavaScript
// so it can be copied over again when the mockup changes.
// From design/segurinho-mockups/PolicyDesktop.dc.html.
import { DCLogic } from '../dc';

export class Logic extends DCLogic {
  constructor(props) { super(props); this.state = { tab: 'in', q: 0 }; }
  renderVals() {
    var self = this, st = this.state;
    var tick = 'M5 12.5l4.5 4.5L19 7', cross = 'M7 7l10 10M17 7 7 17';
    var LOGOS = { TR: '/segurinho/img/757e6428f7.png', AL: '/segurinho/img/f9811e77c6.png' };
    var PH = { FI: ['var(--success-ink)', 'M12 3l9 9-9 9-9-9z'], MD: ['var(--sky-deep)', 'M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z'] };
    var POLICIES = {
      car: { ini: 'FI', insurer: 'Fidelidade', title: 'Car insurance', sub: 'Fidelidade, Clio, AA-12-BC', subLong: 'Fidelidade, Renault Clio 2019, AA-12-BC', num: 'AU-2023-448120', m: 38, renews: [0, 2],
        renewTitle: 'Renews 2 Jan at €42.50 a month', renewText: '€54 more a year. Ageas covers the same for €36 a month.', renewTextLong: "That's €54 more a year. Nothing changes without your yes.",
        cta: 'Compare 3 offers', ctaHref: '/compare', compare: true, askTitle: 'Ask about your car',
        yes: [
          { t: 'Damage to other people', plain: 'If you cause an accident, we pay for the other side, up to €6,450,000.', clause: 'Art. 4: Third-party liability' },
          { t: 'Broken glass', plain: 'Windscreen, windows and rear window. No deductible.', clause: 'Art. 9: Broken glass' },
          { t: 'Towing and roadside help', plain: '24 hours a day, up to 150 km, in Portugal and Spain.', clause: 'Art. 12: Roadside assistance' },
          { t: 'Legal help', plain: 'A lawyer if there is a dispute after an accident, up to €5,000.', clause: 'Art. 14: Legal protection' }
        ],
        no: [
          { t: 'Damage to your own car', plain: 'After an accident, you pay to repair your car.', clause: 'Art. 4.3: Exclusions' },
          { t: 'Car theft', plain: 'This needs an extra cover.', clause: 'Art. 6: Optional cover' },
          { t: 'New drivers', plain: "Anyone who's had a licence for under 2 years can't drive it.", clause: 'Art. 2.5: Drivers' }
        ],
        details: [['Policy number', 'AU-2023-448120'], ['Since', '2 Jan 2023'], ['Payment', 'Monthly by direct debit'], ['Main driver', 'Aurelian Brovot']],
        qs: [
          { short: 'Lend it to a friend?', q: 'Can I lend my car to a friend?', badge: 'Covered', tone: 'covered', answer: "Yes, if they've had a licence for over 2 years. Otherwise they're not covered.", clause: 'General terms, Art. 2.5: Drivers' },
          { short: 'Hit a post on my own?', q: 'What if I hit a post on my own?', badge: 'Not covered', tone: 'danger', answer: "Damage to your car isn't covered, as you only have third-party cover. Damage to the post is.", clause: 'General terms, Art. 4.3: Exclusions' },
          { short: 'Towing if it breaks down?', q: 'Is towing paid if the car breaks down?', badge: 'Covered', tone: 'covered', answer: 'Yes, 24 hours a day, up to 150 km. Call the number on your Fidelidade card.', clause: 'Special terms, Art. 12: Roadside assistance' }
        ] },
      travel: { ini: 'AL', insurer: 'Allianz', title: 'Travel insurance', sub: 'Allianz, trips up to 90 days', subLong: 'Allianz, worldwide, trips up to 90 days', num: 'VG-2025-117304', m: 4, renews: [1, 15],
        renewTitle: 'Renews 15 Feb at €4 a month', renewText: 'Your Visa card already covers your trips, so you pay twice.', renewTextLong: 'Your Visa card already covers your trips, so you pay €48 a year twice.',
        cta: 'See why you pay twice', ctaHref: '/buy', compare: true, askTitle: 'Ask about your trips',
        yes: [
          { t: 'Doctors abroad', plain: 'Doctors and hospitals outside Portugal, up to €30,000.', clause: 'Art. 2.1: Medical costs' },
          { t: 'Lost or late luggage', plain: 'Up to €1,000 if your bag is lost, €150 if it comes over 12 hours late.', clause: 'Art. 2.3: Luggage' },
          { t: 'Cancelled trip', plain: 'Your tickets back if you cancel because you are ill, up to €2,000.', clause: 'Art. 2.4: Cancellation' }
        ],
        no: [
          { t: 'Trips over 90 days', plain: 'Longer stays need a different policy.', clause: 'Art. 1.4: Length of trip' },
          { t: 'Risky sports', plain: 'Off-piste skiing, diving below 20 m and the like.', clause: 'Art. 5.2: Exclusions' }
        ],
        details: [['Policy number', 'VG-2025-117304'], ['Since', '15 Feb 2025'], ['Payment', 'Monthly by card'], ['Who is covered', 'Aurelian Brovot']],
        qs: [
          { short: 'Lost luggage?', q: 'What if the airline loses my bag?', badge: 'Covered', tone: 'covered', answer: 'Yes, up to €1,000. Keep the report the airline gives you.', clause: 'Allianz travel policy, Art. 2.3: Luggage' },
          { short: 'Skiing accident?', q: 'Am I covered if I get hurt skiing?', badge: 'In part', tone: 'info', answer: "On the slopes, yes. Off-piste, no.", clause: 'Allianz travel policy, Art. 5.2: Exclusions' },
          { short: 'Does my Visa cover this?', q: 'Does my Visa card cover the same?', badge: 'Paying twice', tone: 'danger', answer: 'Yes. Doctors abroad, luggage and cancelled trips are all on your Visa card too.', clause: 'Allianz travel policy, Art. 2: What is covered' }
        ] },
      home: { ini: 'TR', insurer: 'Tranquilidade', title: 'Home contents', sub: 'Tranquilidade, flat in Arroios', subLong: 'Tranquilidade, your things in your flat in Arroios, Lisbon', num: 'MR-2022-903551', m: 9, renews: [2, 1],
        renewTitle: 'Renews 1 Mar at €9 a month', renewText: 'Same price as this year. Nothing to do.', renewTextLong: 'Same price as this year. Nothing to do.',
        cta: 'Report a claim', ctaHref: '/claims/new', compare: false, askTitle: 'Ask about your home',
        yes: [
          { t: 'Water damage', plain: 'Leaks and burst pipes that damage your things. You pay the first €150.', clause: 'Art. 3.1: Water damage' },
          { t: 'Theft at home', plain: 'Up to €2,500 per item. You pay the first €150.', clause: 'Art. 3.4: Theft' },
          { t: 'Fire and smoke', plain: 'Your things, if there is a fire or smoke damage.', clause: 'Art. 3.3: Fire' },
          { t: 'Damage to neighbours', plain: "If something in your flat damages a neighbour's, up to €50,000.", clause: 'Art. 7: Liability' }
        ],
        no: [
          { t: 'Things away from home', plain: 'Your bike or laptop outside the flat.', clause: 'Art. 3.2: Items away from home' },
          { t: 'The building', plain: "Walls and pipes are on your landlord's insurance.", clause: 'Art. 1.2: What we insure' }
        ],
        details: [['Policy number', 'MR-2022-903551'], ['Since', '1 Mar 2022'], ['Payment', 'Monthly by direct debit'], ['Address', 'Rua de Arroios, Lisbon']],
        qs: [
          { short: 'Leak from upstairs?', q: 'Water came through the ceiling from upstairs. Am I covered?', badge: 'Covered', tone: 'covered', answer: "Yes, for your things. Your neighbour's insurance pays for the building.", clause: 'Tranquilidade contents policy, Art. 3.1: Water damage' },
          { short: 'Bike stolen outside?', q: 'Is my bike covered if it gets stolen in the street?', badge: 'Not covered', tone: 'danger', answer: 'Only at home. Stolen in the street, you would pay.', clause: 'Tranquilidade contents policy, Art. 3.2: Items away from home' },
          { short: 'Laptop stolen at home?', q: 'If my laptop is stolen at home, who pays?', badge: 'Covered', tone: 'covered', answer: 'Your contents policy pays up to €2,500 per item. You pay the first €150.', clause: 'Tranquilidade contents policy, Art. 3.4: Theft' }
        ] },
      health: { ini: 'MD', insurer: 'Médis', title: 'Health insurance', sub: 'Médis, Option 2', subLong: 'Médis, Option 2, for Aurelian Brovot', num: 'HS-2024-220871', m: 32, renews: [5, 1],
        renewTitle: 'Renews 1 Jun at €32 a month', renewText: 'Same price as this year. Nothing to do.', renewTextLong: 'Same price as this year. Nothing to do.',
        cta: 'Report a claim', ctaHref: '/claims/new', compare: false, askTitle: 'Ask about your health cover',
        yes: [
          { t: 'Doctors and hospitals', plain: 'In the Médis network. You pay €15 a visit.', clause: 'Art. 3: Doctors and hospitals' },
          { t: 'Tests and scans', plain: 'Blood tests, X-rays and scans when a doctor asks for them.', clause: 'Art. 4: Exams' },
          { t: 'Dentist check-ups', plain: 'Once a year, at 20% off in the Médis network.', clause: 'Art. 5.2: Dental care' }
        ],
        no: [
          { t: 'Dental treatment', plain: 'Fillings, braces and implants.', clause: 'Art. 5.3: Dental exclusions' },
          { t: 'Glasses and lenses', plain: 'Not part of Option 2.', clause: 'Art. 6: Optional cover' },
          { t: 'Care outside Portugal', plain: 'Only emergencies, up to €5,000.', clause: 'Art. 8: Abroad' }
        ],
        details: [['Policy number', 'HS-2024-220871'], ['Since', '1 Jun 2024'], ['Payment', 'Monthly by direct debit'], ['Who is covered', 'Aurelian Brovot']],
        qs: [
          { short: 'Dentist?', q: 'Does my health insurance cover the dentist?', badge: 'In part', tone: 'info', answer: 'Check-ups only, at 20% off in the Médis network. Treatment is not included.', clause: 'Médis health policy, Art. 5.2: Dental care' },
          { short: 'Physio?', q: 'Is physio covered?', badge: 'Covered', tone: 'covered', answer: 'Up to 20 sessions a year, when a doctor prescribes it.', clause: 'Médis health policy, Art. 4.2: Physiotherapy' },
          { short: 'A doctor in Germany?', q: 'Can I see a doctor when I visit Germany?', badge: 'In part', tone: 'info', answer: 'Only in an emergency, up to €5,000. Your travel policy covers the rest.', clause: 'Médis health policy, Art. 8: Abroad' }
        ] }
    };
    var where = typeof location !== 'undefined' ? (location.hash.slice(1) || location.pathname.split('/')[2] || '') : '';
    var p = POLICIES[where] || POLICIES.car;
    function daysTo(md) {
      var now = new Date(), t = new Date(now.getFullYear(), md[0], md[1]);
      if (t < now) t = new Date(now.getFullYear() + 1, md[0], md[1]);
      return Math.ceil((t - now) / 864e5);
    }
    var left = daysTo(p.renews), ph = PH[p.ini] || PH.FI;
    var pol = {
      title: p.title, sub: p.sub, subLong: p.subLong, num: p.num, insurer: p.insurer, price: '€' + p.m,
      hasLogo: !!LOGOS[p.ini], noLogo: !LOGOS[p.ini], logo: LOGOS[p.ini] || '', tileBg: LOGOS[p.ini] ? 'var(--white)' : ph[0], phD: ph[1],
      renewTitle: p.renewTitle, renewText: p.renewText, renewTextLong: p.renewTextLong,
      bar: Math.max(4, Math.round(100 - left / 365 * 100)) + '%', left: left + (left === 1 ? ' day' : ' days') + ' left to decide',
      cta: p.cta, ctaHref: p.ctaHref, hasCompare: p.compare, askTitle: p.askTitle
    };
    var covered = p.yes, notCovered = p.no;
    var isIn = st.tab === 'in';
    var list = isIn ? covered : notCovered;
    var qs = p.qs;
    var a = qs[st.q];
    return {
      pillSize: 40, no: false, pol: pol,
      tabs: [['in', 'Covered (' + covered.length + ')'], ['out', 'Not covered (' + notCovered.length + ')']].map(function (t) {
        var on = st.tab === t[0];
        return { label: t[1], sel: on ? 'true' : 'false', bg: on ? 'var(--surface)' : 'transparent', color: on ? 'var(--ink)' : 'var(--ink-muted)', shadow: on ? '0 2px 8px rgba(11,19,43,0.08)' : 'none', pick: function () { self.setState({ tab: t[0] }); } };
      }),
      items: list.map(function (c, i) {
        return Object.assign({}, c, {
          d: isIn ? tick : cross,
          tileBg: isIn ? 'var(--sky-soft)' : 'var(--danger-soft)',
          tileInk: isIn ? 'var(--sky-deep)' : 'var(--danger-ink)',
          delay: (i * 0.05) + 's'
        });
      }),
      details: p.details.map(function (d) { return { k: d[0], v: d[1] }; }),
      a: { q: a.q, badge: a.badge, badgeClass: 'sg-badge sg-badge-' + a.tone, answer: a.answer, clause: a.clause },
      questions: qs.map(function (x, k) {
        var on = k === st.q;
        return { short: x.short, pressed: on ? 'true' : 'false', bg: on ? 'var(--cobalt)' : 'var(--surface)', color: on ? 'var(--on-cobalt)' : 'var(--ink)', ring: on ? 'none' : 'inset 0 0 0 1px var(--line)', pick: function () { self.setState({ q: k }); } };
      })
    };
  }
}
