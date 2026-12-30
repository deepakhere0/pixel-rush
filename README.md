# Pixel Rush

Website and dashboards for the AI Game Development Championship. Next.js (App Router), React and TypeScript.

```bash
npm install
npm run dev
```

No settings are needed. Demo mode is on by default: the student, judge and organiser areas ask visitors to pick a
role on `/login`, without a password. Everything else is public.

## Pages

| Area | Routes |
| --- | --- |
| Public | `/` `/about` `/how-it-works` `/prizes` `/rules` `/games` `/leaderboard` `/contact` |
| Teams | `/register` `/join` `/login` `/dashboard` |
| Staff | `/judge` `/admin` |
| Design system | `/design-system/foundations` `/components` `/robots` `/states` |

## Where things are

- `src/styles`: `pixel-rush.css` holds the shared tokens and components. Each page has its own scoped file.
- `src/components/pages`: one component per page. `robot.tsx`, `nav.tsx`, `footer.tsx` and `mini-game.tsx` are shared.
- `src/data`: demo games, teams, scores, robots.
- `src/config/site.ts`: the `SAMPLE_DATA` switch behind the sample banner and practice notes, and the contact details,
  which come from `CONTACT_EMAIL` and `CONTACT_PHONE`.
- `src/lib/store.ts`: everything a visitor changes, kept in that browser's localStorage. Replace its `read`,
  `write` and actions with API calls to go live. Clear the `pixel-rush-demo-v1` key to reset the demo.

## Google sign-in

1. Copy `.env.example` to `.env.local`.
2. Create a web OAuth client in Google Cloud and add `<your address>/api/auth/google/callback` as a redirect URI.
3. Fill in the client ID, client secret and `AUTH_SECRET`.
4. List judges and organisers in `JUDGE_EMAILS` and `ORGANISER_EMAILS`. Everyone else is a student.
5. Before launch, set `DEMO_MODE=false`. Until then, anyone can pick any role.
6. Keep `SAMPLE_DATA` true until a real backend is connected. Turning demo mode off does not store registrations.
