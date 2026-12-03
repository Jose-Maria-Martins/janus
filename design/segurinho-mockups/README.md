# Segurinho redesign mockups

A light-theme redesign of Janus in the Segurinho brand, for phone (390 × 844) and desktop (1440 wide). These are design mockups, not app code: nothing in `src/` changes, and the app doesn't import anything from this folder.

They were made in a Claude design canvas: https://claude.ai/artifact/Scn8mzFztG42j84U91dFx4 (private, so ask the author for access). The canvas is the easiest way to see them, click through the flows and leave comments.

## Screens

Every screen has a phone and a desktop version.

| Screen | Phone | Desktop |
| --- | --- | --- |
| **First visit and onboarding** | | |
| Welcome | `Welcome.dc.html` | `WelcomeDesktop.dc.html` |
| 1. Account | `SignUp.dc.html` | `SignUpDesktop.dc.html` |
| 2. How we get your policies | `Connect.dc.html` | `ConnectDesktop.dc.html` |
| 3. Your insurers | `Insurers.dc.html` | `InsurersDesktop.dc.html` |
| 4. Your OK | `Consent.dc.html` | `ConsentDesktop.dc.html` |
| Policies arriving | `Tracking.dc.html` | `TrackingDesktop.dc.html` |
| **Home, policies and savings** | | |
| Home | `Main.dc.html` | `HomeDesktop.dc.html` |
| Life check-in | `CheckIn.dc.html` | `CheckInDesktop.dc.html` |
| What we found | `Buy.dc.html` | `BuyDesktop.dc.html` |
| Buy cover: bike | `BuyReview.dc.html` | `BuyReviewDesktop.dc.html` |
| Policy | `PolicyDetail.dc.html` | `PolicyDesktop.dc.html` |
| Compare offers | `CompareOffers.dc.html` | `CompareDesktop.dc.html` |
| Ask | `Ask.dc.html` | `AskDesktop.dc.html` |
| **Claims and profile** | | |
| Claims | `Claims.dc.html` | `ClaimsDesktop.dc.html` |
| Report: you're covered | `ReportCovered.dc.html` | `ReportCoveredDesktop.dc.html` |
| Open claim | `ClaimDetail.dc.html` | `ClaimDetailDesktop.dc.html` |
| Profile | `Profile.dc.html` | `ProfileDesktop.dc.html` |

Shared pieces: `TabBar.dc.html` is the phone tab bar, and `Sidebar.dc.html` is the desktop navigation.

## What's in this folder

- `*.dc.html`: one file per screen. Each is HTML with `{{holes}}` and a small `Component` class at the bottom that fills them in and handles taps. They render inside the design canvas, which supplies `support.js`. Opened straight in a browser they show the raw template.
- `canvas.json`: where each screen sits on the canvas, and its title.
- `ds/segurinho/`: the Segurinho design tokens (`tokens.css`, `tokens.json`) and the small component bundle the screens use (logo, app icon, buttons, badges).
- `assets/`: insurer logos (Ageas, Allianz, Generali, Tranquilidade).

## Images

Some phone screens carry the insurer logos inline. The desktop screens load them from canvas uploads instead, so on GitHub those links don't resolve:

| Link in the files | File here |
| --- | --- |
| `/_blob/fc9c6de911f6f11f1e8ecf5ae06cda27` | `assets/ageas.png` |
| `/_blob/f8d9111ff794da7d20931d810ff83752` | `assets/allianz.png` |
| `/_blob/2c5c740f0f176f5af7c327d175a7a4bd` | `assets/generali.png` |
| `/_blob/b3be3cb056adec5db6a00406a5e0cb8f` | `assets/tranquilidade.png` |

The two people photos aren't included, because they're stock photos: Rita, the claims handler (`/_blob/ac7a0322573ff84ab339d416fb82b8ac`), and the profile picture (`/_blob/2750ed4c97d42d83740cf9df2bccbb2e`). Insurers without a logo file (Fidelidade, Médis, Zurich, Lusitania, Multicare) use simple placeholder marks.
