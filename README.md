# School Admissions Tracker (prototype)

A viable prototype for a real problem at an inclusive school in Addis Ababa (MALD School context):
registration is all physical/paper, staff communicate via Telegram where messages can be deleted
and denied, and parents promised a place for this semester were never contacted again because
they were forgotten — no priority list — and had to find other schools last minute.

**Built to show, then fix.** Validation questions come next; this prototype exists so the
conversation is concrete.

## Features

- **Add applicant** — child, parent, phone, grade, campus (Summit CMC / Lancha / Vatican),
  status (Applied → Assessment → Waitlist → Offered → Accepted → Enrolled / Declined / Withdrawn),
  priority factors (sibling, deposit, assessment), notes. Duplicate warning on same child + parent phone.
- **Priority / waitlist queue** — sorted with a transparent demo score
  (sibling +30, deposit +25, assessment +20, waiting time up to +25; earlier application breaks ties),
  position numbers, filter by grade/campus. The school sets the real rule.
- **Follow-up queue** — red: offered a place but not contacted in 3+ days; amber: no contact in 7+ days.
  This is the "forgotten parent" alarm.
- **Immutable contact log** — every call/Telegram/visit logged with date, method, outcome.
  Entries cannot be deleted or edited in the UI: the audit trail Telegram doesn't give you.
- **Dashboard** — counts by status, capacity per grade vs applicants.
- **Search/filter** by name, phone, status, grade.
- **Amharic / English UI toggle**, phone-first, PWA (installable, offline app shell).
- **Sample data** — ~30 invented, deliberately messy applicants (missing phones, a duplicate,
  forgotten promised places), flagged SAMPLE, one-tap clear.
- **Export CSV/JSON, import JSON** backup.

## Demo instructions (showing the friend)

1. Open the page → **Sample & backup → Load sample applicants**.
2. **Dashboard** — counts and capacity at a glance.
3. **Follow-ups** — red/amber forgotten parents, the exact failure she described.
4. Tap an applicant → log a contact → show it can't be deleted.
5. **Waitlist queue** — who is next, and *why* (score breakdown on every card).
6. Toggle **አማርኛ**.

## Validation questions to ask

Registration flow step-by-step; where paper goes and who holds the list; applicants vs spots
per semester; how priority is really decided; what happened with forgotten parents; what goes
via Telegram and an example of delete-and-deny; parent email vs phone/Telegram; who approves a
new system and would they pay; who enters data daily; phones/computers/internet at the desk;
the one fix staff would pick first.

## Privacy — read before real use

This prototype stores data **only in the browser's localStorage on one device**. It is for
demo with invented data. Real children's/parents' data requires a proper backend with accounts,
role-based access control, backups, and a data-retention policy. Do not enter real applicant
data into this prototype.

## Deploy (when ready)

1. Create a GitHub repo (e.g. `school-admissions-tracker`), push these files.
2. Cloudflare → Workers & Pages → Create → connect the repo → deploy.
3. Add custom domain, e.g. `admissions.getwisetutors.com` (free subdomain; DNS already on Cloudflare).
4. Check the project's Git connection is not disconnected if pushes don't deploy.

## Files

`index.html`, `styles.css`, `script.js`, `icon.svg`, `manifest.webmanifest`, `sw.js`, this README.
Vanilla HTML/CSS/JS, no build step, no dependencies.

## MALD colour skin (2026-12-11, reversible)
Palette from maldschool.com: deep green #0B6B54 (header/primary buttons), logo purple #CE33EA used sparingly (header accent strip; darkened #9E1FB8 for active tab/score pill/queue position for contrast), light green #E6F7E6 pills, beige #CBBFAE card edge, white cards. Header logo hotlinks https://www.maldschool.com/mald-logo.png for demo only — replace with permission/own asset before real use.
Backtrack: restore styles.css.bak -> styles.css, index.html.bak -> index.html, and ~/workspace/school-admissions-preview.html.bak -> preview.
