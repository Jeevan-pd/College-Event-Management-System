# College Event Management System (Python Full Stack)

Frontend: React (Vite) + CSS  
Backend: Flask REST API + CORS  
Database: MySQL  

## Folder structure

- `frontend/` React UI (http://localhost:3000)
- `backend/` Flask API (http://127.0.0.1:5000)
- `database/` MySQL schema + seed data

## Features

- Student registration + login/logout
- Admin login
- Event CRUD (Admin)
- View events + search
- Event registration (Student)
- Dashboards (total events / participants / my registrations)
- Form validation + toast messages
- Responsive UI (navbar + sidebar)

## 1) MySQL setup

1. Open MySQL Workbench (or MySQL CLI)
2. Create DB:

```sql
CREATE DATABASE college_event_db;
USE college_event_db;
```

3. Run SQL files (in this order):
- `database/schema.sql`
- `database/seed.sql` (optional but recommended for demo)

Demo credentials (from `seed.sql`):
- Admin: `admin@college.com` / `Admin123`
- Student: `asha@student.com` / `Student123`

## 2) Backend setup (Flask)

Open CMD (or PowerShell):

```bat
cd /d "c:\Users\HPLAP640G4JU\OneDrive\Desktop\event managment\backend"
copy .env.example .env
```

Edit `backend\.env` and set:
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME` (default: `college_event_db`)

Create venv + install deps:

```bat
cd /d "c:\Users\HPLAP640G4JU\OneDrive\Desktop\event managment\backend"
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

Run backend:

```bat
.\.venv\Scripts\python.exe run.py
```

Test:
- `http://127.0.0.1:5000/api/health`

### Create a new admin (optional)

```bat
cd /d "c:\Users\HPLAP640G4JU\OneDrive\Desktop\event managment\backend"
.\.venv\Scripts\python.exe scripts\create_admin.py "Admin2" "admin2@college.com" "Admin123"
```

## 3) Frontend setup (React)

```bat
cd /d "c:\Users\HPLAP640G4JU\OneDrive\Desktop\event managment\frontend"
copy .env.example .env
npm install
npm run dev -- --port 3000 --strictPort
```

Open:
- `http://localhost:3000`

## Run both together

- Terminal 1: Backend (`backend\run.py`)
- Terminal 2: Frontend (`npm run dev -- --port 3000 --strictPort`)

## API endpoints (REST)

- `POST /api/students/register`
- `POST /api/students/login`
- `POST /api/admin/login`
- `GET /api/events?q=...`
- `POST /api/events` (admin)
- `PUT /api/events/<id>` (admin)
- `DELETE /api/events/<id>` (admin)
- `POST /api/events/<id>/register` (student)
- `GET /api/registrations/me` (student)
- `GET /api/dashboard/admin` (admin)
- `GET /api/dashboard/student` (student)

Auth:
- Use header `Authorization: Bearer <token>`

## API testing (Postman / Thunder Client / curl)

Student login:

```bat
curl -X POST http://127.0.0.1:5000/api/students/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"asha@student.com\",\"password\":\"Student123\"}"
```

List events:

```bat
curl http://127.0.0.1:5000/api/events
```

## Common errors and fixes

- **`python` not recognized**: use `py` (Python Launcher), e.g. `py -m venv .venv`
- **`pip` not recognized**: use `.\.venv\Scripts\python.exe -m pip ...`
- **CORS error**: ensure backend is running and `FRONTEND_ORIGIN=http://localhost:3000` in `backend\.env`
- **MySQL access denied**: fix `DB_USER/DB_PASSWORD` in `backend\.env`
- **Tables missing**: run `database/schema.sql`
- **Port 3000 in use**: close other React servers, then rerun with `--strictPort`
- **PostCSS / tailwind error**: remove global `C:\Users\<you>\postcss.config.js` or keep project `frontend\postcss.config.cjs`

## Mini project abstract (short)

This College Event Management System is a full-stack web application that helps a college manage events efficiently. Admins can create, update, and delete events, while students can register, search events, and view their registrations. The system uses a Flask REST API with a MySQL database and a React-based responsive UI, ensuring a clean workflow and secure password storage.

## Viva questions (sample)

1. **What is REST?**  
   A client-server architecture where resources are accessed via HTTP methods (GET/POST/PUT/DELETE) and JSON responses.
2. **Why use CORS?**  
   The frontend and backend run on different origins (`localhost:3000` vs `127.0.0.1:5000`), so the backend must allow cross-origin requests.
3. **Why hash passwords?**  
   To avoid storing plain text passwords; hashes are safer even if DB is leaked.
4. **What is a foreign key?**  
   A constraint that links two tables, ensuring referential integrity (e.g., `registrations.event_id` → `events.event_id`).
5. **What is useEffect in React?**  
   A hook used for side effects like data fetching after component render.

## Report content (outline)

- Problem statement
- Objectives
- Modules (Admin, Student, Event, Registration)
- Technology stack
- System design (DB schema + API architecture)
- Implementation details
- Testing (API testing + UI testing)
- Screenshots
- Conclusion + future scope (email notifications, QR check-in, role-based permissions, pagination)

