# Kafewo Ajiguabom Titus — Personal Website

Plain HTML, CSS and JavaScript (no framework). Backend: Supabase.

## Structure
- `index.html`, `css/style.css`, `js/main.js` — public site
- `admin.html`, `css/admin.css`, `js/admin.js` — private owner dashboard (not linked from the public site)
- `images/portrait.jpg` — default portrait (can be replaced from the admin)
- `supabase-setup.sql` — tables, security rules and file storage
- `vercel.json` — security headers
- `security-checklist.md` — Supabase dashboard settings to apply

## Setup
1. Supabase: SQL Editor > run `supabase-setup.sql`.
2. Authentication > Users > add your owner account; turn off public sign-ups.
3. Put your Supabase URL and publishable key in the `SB_CFG` line of `js/main.js` and `js/admin.js` (already filled in).
4. Push to GitHub, import the repo in Vercel (no build settings needed).
5. Supabase > Authentication > URL Configuration: set your site URL and add your admin page URL as a redirect URL.
6. Open `/admin.html`, sign in, set up two-step login first, then edit content.

Never commit a Supabase secret / service_role key.
