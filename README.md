# Patient Record Management System

A full-stack web application for managing patient records, appointments, and healthcare operations.

## Tech Stack
- **Backend**: Laravel (PHP) + SQLite
- **Frontend**: React + Tailwind CSS

## Roles
- Admin, Doctor, Staff, EHO, Patient

## Setup & Run

### Backend
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

### Frontend
```bash
cd frontend
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
