# ARK Digital Marketing – MERN Stack Website

A production-ready full-stack business website built with the MERN stack.

## Tech Stack
| Layer    | Technology                           |
|----------|--------------------------------------|
| Frontend | React 18, Framer Motion, React Icons |
| Backend  | Node.js, Express.js                  |
| Database | MongoDB Atlas (Mongoose ODM)         |
| Email    | Nodemailer (SMTP / Gmail / Brevo)    |

## Project Structure
```
ark-digital-marketing/
├── client/          # React frontend (CRA)
│   └── src/
│       ├── components/  (Navbar, Hero, About, Services, WhyUs, Industries, Process, CTA, Contact, Footer)
│       ├── hooks/useInView.js
│       ├── App.js
│       └── index.css
└── server/          # Express backend
    ├── config/db.js
    ├── controllers/contact.controller.js
    ├── models/contact.model.js
    └── routes/contact.routes.js
```

## Quick Start

### 1. Install all dependencies
```bash
npm run install-all
```

### 2. Configure environment
```bash
cp server/.env.example server/.env
# Fill in MONGO_URI and SMTP credentials
```

### 3. Run development
```bash
npm run dev
# React: http://localhost:3000
# API:   http://localhost:5000
```

## API
- POST /api/contact — submit consultation form (saves to MongoDB + sends email)
- GET  /api/contact — list all submissions
- GET  /api/health  — health check

## Deploy
- Frontend: `cd client && npm run build` → Vercel/Netlify
- Backend: Render/Railway → point to server/, set env vars, start with `node index.js`

## Customise
- Phone/email: search in Contact.jsx and Footer.jsx
- Social links: update href="#" in Footer.jsx
- Colors: CSS variables in client/src/index.css

© 2026 ARK Digital Marketing. All Rights Reserved.
