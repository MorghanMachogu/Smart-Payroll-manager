# Smart Payroll Manager (React + PHP + MySQL)

A lightweight payroll management system built with **React (frontend)** and **PHP + MySQL (backend)**.
Designed to showcase full-stack skills for SME-focused HR applications — inspired by Lixnet Technologies' "Evolve".

## Repo structure

```
smart-payroll-manager/
├── client/     # React + Tailwind frontend
├── server/     # PHP backend API
├── db.sql      # Database schema
└── README.md
```

## Quick setup

1. Backend:
   - Put the `server/` folder inside your local server folder (e.g., XAMPP `htdocs/smart-payroll-manager/server`).
   - Import `db.sql` into phpMyAdmin.
   - Start Apache & MySQL.

2. Frontend:
   - Open `client/` in terminal.
   - Run `npm install`
   - Run `npm run dev`
   - Visit `http://localhost:5173`

## Notes
- The frontend expects the backend API at:
  `http://localhost/smart-payroll-manager/server/api/`
- If you place server elsewhere, update `client/src/api.js` baseURL accordingly.

## Author
**Morghan Machogu Atandi**
