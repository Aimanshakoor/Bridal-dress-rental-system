# 👰 Noor Bridal
### Bridal and Dress Rental Management System

Buying a bridal dress is expensive and it is usually worn only once.
Noor Bridal lets customers rent one for the dates they need.
This is a university Software Engineering project.

## What you can do
- Create an account and log in
- Look through the bridal collection
- View dress details
- Pick your dates and request a dress
- Change or cancel a booking while it is still "Requested"

The system stops two bookings of the same dress on overlapping dates.
## Project Links

### Live Application
- **Frontend Deployment:** https://aimanshakoor.github.io/Bridal-dress-rental-system/
- **Backend API (Railway):** https://railway.com/project/d839d0c8-18f0-4534-b000-9f6fe151e99d
- **Database Hosting:** Railway MySQL Database (managed database; connection details are private).

### Project Management & Communication
- **Jira Project:** https://aiman-umt-1234.atlassian.net/jira/software/projects/BADRMS/boards/6/backlog
- **Slack Workspace:** https://app.slack.com/client/T0D06EUH3BM/C0D172XGPSL

### UI/UX Design & Prototypes
- **Figma Screens:** https://www.figma.com/proto/npC4VdNNcs7O2aKb3QM2wm/Untitled?node-id=6-2&p=f&t=EEkcpxylcFK1PGqE-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=6%3A2&show-proto-sidebar=1

### Source Code
- **GitHub Repository:** https://github.com/Aimanshakoor/Bridal-dress-rental-system

## User roles
| Role | What it covers |
|---|---|
| Customer | Sign up, book and manage bookings |
| Admin | Accept or reject bookings  |
| Staff, Clothing Business, Delivery Company | Design screens only |

## Main screens
- Log in and Sign up
- Bridal collection and dress details
- Availability and booking
- My bookings

## Built with
| Part | Tools |
|---|---|
| Design | Figma |
| Frontend | React, Vite, React Router |
| Backend | Laravel, Sanctum |
| Database | MySQL |

## Getting started
You need Node.js, PHP, Composer and MySQL.

**1. Start the backend**
```
cd backend
composer install
copy .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```
Add your MySQL details to `.env` before `migrate`.

**2. Start the frontend**
```

npm install
npm run dev
```
Then open `http://localhost:5173/#/log-in`

## Database tables
- `users`: customers and admin
- `dresses`: name, category, size, rent and deposit
- `bookings`: customer, dress, dates and status

## Input checks
- One account per email
- Password of at least 6 characters
- No pickup dates in the past
- Return date must not be before pickup date

## Still to do
- Online payment
- Admin approval screen
- Working screens for staff, suppliers and delivery companies
- Some screens still show sample data

Frontend is in the project root and the Laravel backend is in the `backend` folder.
## Team
- Aiman Shakoor S2025065062(requirements, screens, testing and GitHub setup)
- Aiman Naseer S2025065063(user guide, testing notes and application screenshots)
