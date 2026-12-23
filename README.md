# Muhammad Musab: MERN Portfolio ("Command Center")

A full-stack developer portfolio where **everything is editable from an admin panel**: projects, skills, experience, education, certificates, testimonials, blog posts, profile, social links, photo and CV. Visitors get an interactive, terminal-inspired site; you get a dashboard with analytics and an inbox.

- **Frontend:** React 18 (Vite), React Router, Tailwind CSS, Framer Motion
- **Backend:** Node.js + Express (MVC), MongoDB + Mongoose, JWT auth
- **Security:** helmet, CORS allow-list, rate limiting, input validation/sanitization, bcrypt, NoSQL-injection guard

## Screenshots

| Home (dark) | Home (light) | Mobile |
|---|---|---|
| ![Home dark](docs/screenshots/home-dark.png) | ![Home light](docs/screenshots/home-light.png) | ![Mobile](docs/screenshots/home-mobile.png) |

| Project details | Command bar (`Ctrl+K`) |
|---|---|
| ![Project modal](docs/screenshots/project-modal.png) | ![Command bar](docs/screenshots/command-bar.png) |

| Admin dashboard | Admin: edit a project | Admin: inbox | Admin on mobile |
|---|---|---|---|
| ![Dashboard](docs/screenshots/admin-dashboard.png) | ![Project form](docs/screenshots/admin-project-form.png) | ![Inbox](docs/screenshots/admin-inbox.png) | ![Admin mobile](docs/screenshots/admin-mobile.png) |

> Screenshots were captured from the production build running against sample data from the seed script.

## Features

**Public site**
- Boot sequence, rotating role text, live particle background, magnetic buttons, custom cursor (desktop only)
- Interactive terminal in the hero: `help`, `about`, `skills`, `projects`, `hire --me`, `resume`, `theme light`, `accent nebula`…
- `Ctrl/Cmd + K` command bar (also the mobile menu)
- AERVIS-style look (deep navy, electric blue, cyan, purple): light/dark mode + 3 accent themes (`aervis`, `nebula`, `glacier`), saved in `localStorage`
- Projects with category filter and detail modal (views are counted)
- Experience shown as a `git log`; certificates open in a "View certificate" modal
- Contact form → saved in MongoDB → emailed to you (honeypot + rate limit)
- Resume download with a counter; floating WhatsApp button; brand-colored social icons
- Learning Journey (blog) section that appears once you publish a post
- Accessible: semantic HTML, keyboard navigation, focus management in dialogs, `prefers-reduced-motion`

**Admin panel (`/admin`)**
- Dashboard: total views, last-30-days chart, most viewed projects, resume downloads, unread messages
- Add / edit / delete: projects, skills, experience, education, certificates, testimonials, posts
- Profile editor: headline, roles, about, contact info, socials, services, stats, avatar, resume PDF
- Inbox: read/unread, reply by email, delete. Password change.

## Project structure

```
portfolio/
├── client/                    React app (Vite)
│   ├── src/
│   │   ├── admin/             Admin panel (lazy-loaded chunk)
│   │   ├── components/        Hero, Terminal, Rail, CommandBar, Modal, ...
│   │   ├── sections/          About, Skills, Experience, Projects, ...
│   │   ├── context/           Theme + data providers
│   │   ├── lib/               API client, section helpers
│   │   └── pages/
│   ├── public/                favicon, og-image.png, _redirects
│   ├── vercel.json  netlify.toml
│   └── .env.example
├── server/                    Express API
│   ├── src/
│   │   ├── models/            Profile, Project, Skill, Experience, Education,
│   │   │                      Certificate, Testimonial, Message, Post, Stat, Admin
│   │   ├── controllers/  routes/  middleware/  utils/  config/
│   │   └── seed/seed.js       Fills the DB from the CV
│   ├── uploads/               Uploaded images + CV (git-ignored)
│   └── .env.example
├── docs/screenshots/
└── render.yaml                Optional Render blueprint for the API
```

## Run it locally

**Prerequisites:** Node.js 18+, and MongoDB (local install, Docker, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster).

### 1. API

```bash
cd server
cp .env.example .env        # then edit .env (see table below)
npm install
npm run seed                # fills the DB from the CV + creates your admin user
npm run dev                 # http://localhost:5000
```

Generate a strong `JWT_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Check it works: open <http://localhost:5000/api/health>.

### 2. Frontend

```bash
cd client
cp .env.example .env
npm install
npm run dev                 # http://localhost:5173
```

Admin panel: <http://localhost:5173/admin> (use `ADMIN_EMAIL` / `ADMIN_PASSWORD` from the server `.env`).

### 3. Production build

```bash
cd client && npm run build   # output in client/dist
cd server && npm start
```

### Environment variables

**`server/.env`**

| Variable | Required | Description |
|---|---|---|
| `MONGODB_URI` | yes | MongoDB connection string |
| `JWT_SECRET` | yes | 32+ random characters |
| `CLIENT_URL` | yes | Frontend origin(s) allowed by CORS, comma-separated, no trailing slash |
| `SERVER_URL` | yes | Public URL of this API. Used to build links to uploaded files |
| `PORT` | no | Default `5000` |
| `JWT_EXPIRES_IN` | no | Default `7d` |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | for seed | First admin account (password 12+ chars) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO` | optional | Email notifications. Without them, messages still save to the inbox |

For Gmail, enable 2-step verification and create an **App Password**; use that as `SMTP_PASS`.

**`client/.env`**

| Variable | Description |
|---|---|
| `VITE_API_URL` | API base URL, no `/api` and no trailing slash |
| `VITE_BASE` | Base path. `/` by default; use `/<repo-name>/` for a GitHub Pages project site |
| `VITE_SITE_URL` | Your public site URL. Used at **build time** for the canonical link, Open Graph image, `sitemap.xml` and `robots.txt` |

Vite reads these at build time, so rebuild after changing them.

## Editing content from the admin panel

1. Go to `/admin` and sign in.
2. **Profile**: name, headline, rotating hero roles, about text, contact details, WhatsApp number, social links (leave a URL empty to show an inert icon), services, stats and your photo. Upload your **resume PDF** here.
3. **Projects**: click *New project*. Category drives the filter tabs. Add screenshots, live and GitHub links, and tick *Featured* to highlight it. The seed includes one project marked **Placeholder**: replace it with your first real MERN project and untick *Placeholder*.
4. **Certificates**: attach the certificate image so *View certificate* shows it.
5. **Testimonials**: the seeded one is a placeholder. Replace or delete it.
6. **Learning Journey**: write posts as drafts, then tick *Published*. The public section and its menu entry appear automatically once one is published.
7. **Skills**: set an optional level (0–100) to show a progress bar; leave it empty for a plain chip.
8. **Inbox**: opening a message marks it read. Use *Reply by email* to answer.

Seeded data comes only from your CV and details you provided. Nothing is invented. Two items to confirm in the admin: your Matric start year (the CV prints "202-2022") and the end date of your LucrumX role.

## API reference

Public `GET` endpoints return published data. Writes need `Authorization: Bearer <token>`.

| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | `/api/health` | no | Health check |
| POST | `/api/auth/login` | no | Rate-limited: 10 / 15 min |
| GET | `/api/auth/me` | admin | |
| PUT | `/api/auth/password` | admin | 12+ characters |
| GET/PUT | `/api/profile` | GET public, PUT admin | |
| GET | `/api/profile/resume` | no | Downloads the PDF and counts it |
| POST | `/api/profile/resume` | admin | Upload PDF (5 MB) |
| POST | `/api/uploads` | admin | Upload JPG/PNG/WebP (5 MB), returns `{ url }` |
| GET/POST/PUT/DELETE | `/api/{projects,skills,experience,education,certificates,testimonials,posts}` | writes admin | `GET /projects?category=MERN` filters |
| POST | `/api/messages` | no | Contact form. 5 / hour per IP |
| GET/PATCH/DELETE | `/api/messages[/:id]` | admin | |
| POST | `/api/analytics/view`, `/api/analytics/projects/:id/view` | no | |
| GET | `/api/analytics/summary` | admin | |

## Deployment

> **GitHub Pages?** See [`DEPLOY_GITHUB.md`](DEPLOY_GITHUB.md) (Roman Urdu step-by-step). The workflow in `.github/workflows/deploy.yml` builds and publishes the client automatically; the API still needs Render/Railway + MongoDB Atlas.

Recommended: **MongoDB Atlas** (database) → **Render or Railway** (API) → **Vercel or Netlify** (frontend). Deploy in that order, because each step needs a URL from the previous one.

### 1. Database: MongoDB Atlas

1. Create a free cluster. Under **Database Access**, add a user with a strong password.
2. Under **Network Access**, allow `0.0.0.0/0` (Render/Railway IPs change) and rely on the strong user password. If your host offers static outbound IPs, allow only those.
3. Click **Connect → Drivers** and copy the connection string. Put your database name in it, e.g. `.../portfolio?retryWrites=true&w=majority`. This is your `MONGODB_URI`.

### 2. API: Render

1. Push the repo to GitHub.
2. **New → Web Service** → pick the repo. Set **Root Directory** `server`, **Build** `npm install`, **Start** `npm start`. (Or use the included `render.yaml` as a Blueprint.)
3. Add the environment variables from the table above. Set `NODE_ENV=production`, `SERVER_URL` to the Render URL (for example `https://portfolio-api.onrender.com`) and leave `CLIENT_URL` as a placeholder for now.
4. Deploy, then open `https://<your-api>/api/health`.
5. **Seed production once**, from your own computer, with the production database:
   ```bash
   cd server
   MONGODB_URI="<atlas-uri>" ADMIN_EMAIL="you@example.com" ADMIN_PASSWORD="a-long-password" npm run seed
   ```

**Railway** works the same way: create a service from the repo, set the root directory to `server`, add the same variables, and use the generated public domain as `SERVER_URL`.

> **Important: uploaded files.** Images and your CV are stored on the API server's disk (`server/uploads`). On Render's free plan and most container hosts the disk is **wiped on every deploy and restart**, so uploads would disappear. Fix it with one of:
> - a **Persistent Disk** (Render, paid) or a **Volume** (Railway) mounted at `server/uploads`, or
> - moving uploads to a storage service such as Cloudinary or S3. This needs a small code change in `server/src/middleware/upload.js` and `profileController.js`.
>
> Until then, re-upload after each deploy, or run the API on a host with persistent disk.

### 3. Frontend: Vercel (or Netlify)

1. **Add New → Project** → import the repo. Set **Root Directory** `client`. Framework preset: Vite.
2. Environment variables:
   - `VITE_API_URL` = your API URL, e.g. `https://portfolio-api.onrender.com`
   - `VITE_SITE_URL` = the final site URL, e.g. `https://musab.vercel.app` (or your custom domain)
3. Deploy. `client/vercel.json` already rewrites every route to `index.html` (so `/admin` works on refresh) and sets caching and security headers.

**Netlify:** same variables; build command `npm run build`, publish directory `dist`. `netlify.toml` and `public/_redirects` handle routing.

### 4. Connect the two

1. In the API service, set `CLIENT_URL` to the exact frontend origin (no trailing slash). Include your custom domain too, comma-separated: `https://musab.vercel.app,https://musab.dev`. Redeploy the API.
2. Open the site and the admin panel, sign in, upload your **resume PDF** and photo, and send yourself a test message.

### Post-deploy checklist

- [ ] `/api/health` returns `ok`
- [ ] Site loads data (no "connection refused" screen). If it does, check `VITE_API_URL` and `CLIENT_URL`
- [ ] Admin login works and `ADMIN_PASSWORD` was changed or is strong
- [ ] Resume downloads; contact form sends an email (check spam on the first one)
- [ ] `https://<site>/sitemap.xml` and `/robots.txt` show your real domain
- [ ] Share the link in WhatsApp/LinkedIn to check the preview image
- [ ] Persistent storage for uploads is set up (see warning above)
- [ ] Render free plan: the API sleeps after inactivity and the first request can take ~30 s. Use a paid plan or an uptime pinger if that matters

## Security notes

- Passwords are hashed with bcrypt (cost 12); login is rate-limited and timing-safe for unknown emails.
- Contact and analytics endpoints are rate-limited; the contact form has a honeypot and strips HTML.
- Request bodies are sanitized against `$` / `.` operator injection; uploads are restricted by MIME type and size, renamed randomly, and served with `nosniff`.
- CORS only allows the origins in `CLIENT_URL`. Secrets live in `.env` files that are git-ignored.
- The admin token is kept in `localStorage`. That's simple and fine for a single-owner site, but it means any script injection on the admin page could read it. Keep dependencies updated and don't add third-party scripts to the admin.
- Rotate `JWT_SECRET` to sign everyone out.

## Performance & SEO

Lighthouse (production build, mobile emulation, local server):

| | Mobile | Desktop |
|---|---|---|
| Performance | 94–96 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |

Real-world scores depend on your host and the API's response time. The first paint ships a small entry chunk (≈14 kB gzip); everything below the hero and the whole admin panel load as separate chunks. Fonts are self-hosted; images lazy-load; the particle background starts when the browser is idle and pauses when the tab is hidden.

SEO: meta + Open Graph + Twitter tags, JSON-LD `Person` data, canonical URL, `sitemap.xml`, `robots.txt` (admin disallowed, `noindex` on `/admin`) and a favicon. Replace `client/public/og-image.png` (1200×630) with your own preview card if you like.

## Troubleshooting

| Problem | Fix |
|---|---|
| "connection refused / Could not reach the API" on the site | API not running, wrong `VITE_API_URL` (rebuild after changing), or your origin missing from `CLIENT_URL` |
| `Not allowed by CORS` | Add the exact frontend origin to `CLIENT_URL` (scheme + host, no trailing slash) and restart the API |
| Seed says `Admin (already exists)` | The admin is only created once. Change the password from **Admin → Settings**, or delete the admin document in Atlas and re-seed |
| `npm run seed` skips collections | They already contain data. Use `npm run seed:reset` to wipe content and re-seed (messages, analytics and uploads are kept) |
| Resume button shows an error | No PDF uploaded yet, or the upload was lost on a redeploy (see uploads warning) |
| No emails arrive | SMTP variables missing or wrong (Gmail needs an App Password). Messages are still saved in the inbox |
| 404 on refresh of `/admin` | Your static host is missing the SPA rewrite. Use the included `vercel.json` / `netlify.toml` |
| 429 on login | Too many attempts. Wait 15 minutes |

## Known limitations

- **Uploads are stored on local disk** (see the deployment warning).
- Uploaded images are served as-is; upload **WebP** files (the admin accepts them) for the best performance. There is no automatic conversion.
- "Views" count one per browser session, not unique people.
- Single admin user; no multi-user roles.
