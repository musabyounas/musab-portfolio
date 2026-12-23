# GitHub par deploy karne ki guide (Roman Urdu)

## Pehle yeh samajh lo

Yeh portfolio **MERN** hai, yaani iske 3 hisse hain:

| Hissa | Kahan host hoga | Cost |
|---|---|---|
| Frontend (React, `client/`) | **GitHub Pages** (tumhari purani portfolio ki jagah) | Free |
| Backend API (Express, `server/`) | **Render** (ya Railway) | Free plan |
| Database | **MongoDB Atlas** | Free (M0) |

GitHub Pages sirf static files host karta hai, is liye backend aur database alag jagah lagte hain. **Order zaroori hai:** Atlas → Render → GitHub. Har step ko agle step ka URL chahiye hota hai.

---

## Step 1: MongoDB Atlas (database)

1. <https://www.mongodb.com/atlas> par free cluster (M0) banao.
2. **Database Access** → naya user banao (strong password).
3. **Network Access** → `0.0.0.0/0` allow karo (Render ke IP badalte rehte hain).
4. **Connect → Drivers** se connection string copy karo aur beech mein database ka naam likho:
   `mongodb+srv://USER:PASS@cluster0.xxxx.mongodb.net/portfolio?retryWrites=true&w=majority`
   Yeh tumhara `MONGODB_URI` hai.

## Step 2: Render (API)

1. Render par **New → Web Service** → apni GitHub repo select karo (Step 3 ke baad repo push ho chuki hogi; chaho to pehle Step 3 kar lo, phir yahan aao).
2. **Root Directory:** `server` · **Build:** `npm install` · **Start:** `npm start`
3. Environment variables:

| Name | Value |
|---|---|
| `NODE_ENV` | `production` |
| `MONGODB_URI` | Atlas wali string |
| `JWT_SECRET` | `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` se banao |
| `SERVER_URL` | Render ka apna URL, e.g. `https://portfolio-api.onrender.com` |
| `CLIENT_URL` | `https://musabyounas.github.io` (sirf origin: **path nahi, aakhir mein `/` nahi**) |
| `SMTP_*`, `CONTACT_TO` | Optional (contact form ki email notification) |

4. Deploy ke baad `https://<tumhari-api>/api/health` kholo, `ok` aana chahiye.
5. **Database mein data bharo (sirf ek baar), apne computer se:**
   ```bash
   cd server
   npm install
   MONGODB_URI="<atlas-uri>" ADMIN_EMAIL="tumhari@email.com" ADMIN_PASSWORD="kam-az-kam-12-characters" npm run seed
   ```
   Agar pehle se data hai aur naya content (AERVIS project, Qalam.IT, waghera) chahiye to `npm run seed:reset` chalao. Yeh sirf content collections wipe karta hai, messages nahi.

> **Zaroori warning (uploads):** Render free plan par `server/uploads` har deploy/restart par **delete** ho jata hai. Yani admin se upload ki hui photo, CV PDF aur certificate images ghayab ho sakti hain. Do hal: (a) Render ka paid Persistent Disk, ya (b) Cloudinary par uploads shift karna (chhota code change, main kar dunga). Tab tak restart ke baad dobara upload karni hongi.

## Step 3: GitHub par purani portfolio ki jagah nayi lagana

Pehle yeh dekho ke purani portfolio kis repo mein hai:

- **Agar repo ka naam `musabyounas.github.io` hai** → site `https://musabyounas.github.io/` par hogi. `VITE_BASE` = `/`
- **Agar koi aur naam hai** (jaise `portfolio`) → site `https://musabyounas.github.io/portfolio/` par hogi. `VITE_BASE` = `/portfolio/`

Ab terminal mein (zip ko pehle unzip kar lo, folder ka naam `portfolio-aervis` hai):

```bash
# 1. purani repo clone karo
git clone https://github.com/musabyounas/<PURANI-REPO>.git
cd <PURANI-REPO>

# 2. purane kaam ka backup branch (taake kuch lost na ho)
git branch --show-current            # main aaye to theek, master aaye to neeche dekho
git checkout -b backup-old-portfolio
git push origin backup-old-portfolio
git checkout main

# 3. purani files hatao, nayi copy karo (hidden .github folder samet)
git rm -r -q .
cp -a ../portfolio-aervis/. .

# 4. commit + push
git add -A
git commit -m "Replace portfolio with MERN Command Center (AERVIS theme)"
git push origin main
```

Agar tumhari branch `master` hai: `git branch -M main` chalao aur `git push -u origin main`, phir GitHub Settings → Branches mein default branch `main` kar do (ya `.github/workflows/deploy.yml` mein `main` ko `master` kar do).

`.env` files kabhi commit mat karna. `.gitignore` unhe already block karta hai.

## Step 4: GitHub Pages ON karna

1. Repo → **Settings → Pages → Source: GitHub Actions** select karo.
2. **Settings → Secrets and variables → Actions → Variables** tab mein 3 variables banao:

| Variable | Value (example) |
|---|---|
| `VITE_API_URL` | `https://portfolio-api.onrender.com` (no `/api`, no `/` at the end) |
| `VITE_SITE_URL` | `https://musabyounas.github.io` (project repo ho to `.../<repo>`) |
| `VITE_BASE` | `/` ya `/<repo-name>/` |

3. **Actions** tab → "Deploy portfolio to GitHub Pages" → **Run workflow** (ya koi bhi nayi push). 1-2 minute baad site live.

Aaindah har `git push` par site khud update hogi.

## Step 5: Connect karo aur test karo

1. Render mein `CLIENT_URL` sahi hai? (`https://musabyounas.github.io`). Badla ho to API redeploy karo.
2. Site kholo: data nazar aana chahiye. Agar "Could not reach the API" aaye to `VITE_API_URL` ya `CLIENT_URL` check karo (CORS).
3. `…/admin` par login karo (seed wali email/password) → **Profile** mein photo + resume PDF upload karo, certificates mein images lagao, aur LucrumX/Qalam.IT ki dates check karo.
4. Contact form ka test message bhejo.

## Aam masail

| Masla | Hal |
|---|---|
| Site khuli par khali / assets 404 | `VITE_BASE` galat. Project repo ke liye `/<repo-name>/` (dono taraf slash) |
| `/admin` refresh par 404 | `build:pages` script `404.html` banata hai. Workflow mein yehi chal raha hai, isay mat badlo |
| `Not allowed by CORS` | Render par `CLIENT_URL` mein exact origin likho, phir redeploy |
| Pehli request 30 second leti hai | Render free plan sleep karta hai. Normal hai |
| Photo / CV ghayab ho gayi | Upar wali uploads warning dekho |

## Wapas purani portfolio chahiye?

`git checkout backup-old-portfolio` se purana kaam wapas mil jata hai, ya us branch ko `main` bana do.
