# Personal Portfolio Website (Full Stack)

| Layer     | Technology                     | Hosting          |
|-----------|--------------------------------|------------------|
| Frontend  | React.js (Vite)                | Vercel / Netlify |
| Backend   | Node.js + Express.js           | Render           |
| Database  | MongoDB (Mongoose)             | MongoDB Atlas    |

## Features
- Single page portfolio: Home, About, Skills, Projects, Contact
- Projects are stored in MongoDB and loaded through a REST API
- Filter projects by category
- Contact form saves messages in the database (with validation)
- Owner-only API for adding / editing / deleting projects (secret admin key)
- Responsive layout (mobile + desktop)

## Folder structure
```
portfolio/
├── server/                  <- Backend
│   ├── models/              <- Database schemas (Project, Message)
│   ├── routes/              <- API endpoints (projects, contact)
│   ├── server.js            <- Starts Express + connects MongoDB
│   └── seed.js              <- Adds sample projects
└── client/                  <- Frontend
    └── src/
        ├── components/      <- Navbar, Hero, About, Projects, Contact...
        ├── data/profile.js  <- YOUR name, bio, skills (edit this)
        ├── api.js           <- All backend calls
        └── styles.css
```

## API endpoints
| Method | URL                  | Purpose                  | Access |
|--------|----------------------|--------------------------|--------|
| GET    | /api/projects        | List all projects        | Public |
| POST   | /api/projects        | Add a project            | Admin  |
| PUT    | /api/projects/:id    | Edit a project           | Admin  |
| DELETE | /api/projects/:id    | Delete a project         | Admin  |
| POST   | /api/contact         | Save a contact message   | Public |

Admin requests need the header `x-admin-key: <your ADMIN_KEY>`.

---

## Step by step: run it on your computer

**Step 1. Install tools**: Node.js (LTS) and Git. Check with `node -v`.

**Step 2. Create the free database**
1. Sign up at https://www.mongodb.com/atlas and create a free (M0) cluster.
2. Database Access: create a user and password.
3. Network Access: add IP `0.0.0.0/0` (allows Render to connect).
4. Click Connect > Drivers and copy the connection string.

**Step 3. Start the backend**
```
cd server
npm install
copy .env.example .env      (Mac/Linux: cp .env.example .env)
```
Open `.env`, paste your connection string in `MONGO_URI` (add `/portfolio` before the `?`), and set `ADMIN_KEY`.
```
npm run seed     # adds sample projects
npm run dev      # server on http://localhost:5000
```
Test in the browser: http://localhost:5000/api/projects

**Step 4. Start the frontend** (new terminal)
```
cd client
npm install
copy .env.example .env
npm run dev      # site on http://localhost:5173
```

**Step 5. Personalise**: edit `client/src/data/profile.js` and replace the sample projects
(use `seed.js`, or add through the API as shown below).

Add a project with the API (example using curl):
```
curl -X POST http://localhost:5000/api/projects \
 -H "Content-Type: application/json" -H "x-admin-key: YOUR_ADMIN_KEY" \
 -d '{"title":"My App","description":"What it does","category":"Web","techStack":["React"],"githubUrl":"https://github.com/me/app"}'
```

---

## Step by step: deploy (live link)

**Step 6. Push code to GitHub**
```
git init
git add .
git commit -m "Portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

**Step 7. Deploy backend on Render** (https://render.com)
1. New > Web Service > select your repository.
2. Root Directory: `server`   Build Command: `npm install`   Start Command: `npm start`
3. Environment variables: `MONGO_URI`, `ADMIN_KEY`, and `CLIENT_URL` (put your Vercel URL here after Step 8).
4. Deploy. Copy the URL, e.g. `https://portfolio-api.onrender.com`.
   (Free plan sleeps when idle, so the first load can take about 30 seconds.)

**Step 8. Deploy frontend on Vercel** (https://vercel.com) or Netlify
1. New Project > select the repository.
2. Root Directory: `client`   Framework: Vite   Build: `npm run build`   Output: `dist`
3. Environment variable: `VITE_API_URL` = your Render URL (no slash at the end).
4. Deploy. Copy your live link.

**Step 9. Connect them**: go back to Render and set `CLIENT_URL` to the Vercel link, then redeploy.
Seed the live database once by running `npm run seed` locally with the Atlas `MONGO_URI`.

**Step 10. Final check**: open the live site, confirm projects appear, send a test message, and check the `messages` collection in Atlas.

---

## What to submit
1. GitHub repository link
2. Live website link
3. Screenshots: home page, projects, contact form, Atlas database, Render + Vercel dashboards
4. This README (step by step process) and a short report

## Viva questions you should be ready for
- Why did we split frontend and backend? (separation of concerns, each deploys independently)
- What is CORS and why is it configured? (browser blocks other origins unless the server allows them)
- Why Mongoose schemas? (structure and validation for MongoDB documents)
- What do `useState` and `useEffect` do in `Projects.jsx`?
- Why is `.env` in `.gitignore`? (secrets must never be pushed to GitHub)
