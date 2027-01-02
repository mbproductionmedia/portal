# MBPro Content Portal (v0.1)

A PWA where Mo shares each client's monthly social media plan. Clients view posts, write captions, leave feedback, attach files and approve or request changes.

## Files
- `index.html`: the whole app (HTML, CSS, JS). No build step.
- `config.js`: your Supabase Project URL and anon key (the only file you edit).
- `service-worker.js`, `manifest.json`, icons, Madani fonts: PWA files.
- `sql/01_schema.sql`: database tables, security rules, file storage.
- `sql/02_make_me_admin_and_seed.sql`: makes you admin, adds Align and Atelier, and the Align January 2027 plan.

## Setup, in order
1. **Supabase:** create a new project (for example `mbpro-portal`) in your MB Production account and choose the Pro plan.
2. **SQL editor:** paste and run `sql/01_schema.sql`.
3. **Authentication > Sign In / Providers:** turn OFF "Allow new users to sign up".
4. **Authentication > Users > Add user:** create your own login (email + password).
5. **SQL editor:** in `sql/02_make_me_admin_and_seed.sql`, replace `YOUR_EMAIL` with that email, then run it.
6. **Storage > Settings:** set the upload file size limit to 500 MB so reels fit.
7. **Project Settings > API:** copy the Project URL and the `anon public` key into `config.js`.
8. **GitHub:** on the `mbproductionmedia` account, create a new repo `portal`. Upload every file in this folder except `sql/` and `README.md`. Then go to Settings > Pages, choose Deploy from branch `main` / root.
9. **Authentication > URL Configuration:** set Site URL to `https://mbproductionmedia.github.io/portal/` so invite and reset emails open the app.
10. Open `https://mbproductionmedia.github.io/portal/` and sign in.

## Adding people
1. In the app go to **Users**. Each client has a **Client link** and an **Employee link**. Tap **Create link**, then **WhatsApp** or **Copy link**. The employee link works for the whole team.
2. They sign up with their name, email and their own password, and see "waiting for approval".
3. They appear at the top of **Users**, labelled Client or Employee. Tap **Approve** or **Decline**.
- Forgotten password: tap **Reset link** beside the person and send it to them. It works once, for 24 hours.
- Keep "Allow new users to sign up" OFF in Supabase. Join links work without it.

## Monthly routine
- Open the client > **+ New month** > **Create plan**. Weeks are built from the client's posting days.
- **Import plan:** paste a table (Date | Day | Week | Project | Post), for example from Claude. Posts arrive as drafts.
- Upload media in each post, then tap **Send drafts to client**.
- **Copy plan** gives the month back as a table to paste into Claude.

## Not done yet
- Push notifications. The plan is to use a Supabase function, and the app needs to be installed on the home screen (iOS 16.4+). For now, the home cards and banners show what's pending.
- Export for the Instagram posting script.

## Release checklist
Bump `VERSION` in `index.html`, and bump `CACHE_NAME` in `service-worker.js` when files change.
