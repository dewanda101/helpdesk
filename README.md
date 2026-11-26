# Helpdesk Management System

Sistem manajemen helpdesk dengan arsitektur terpisah:
- **Backend**: Laravel REST API (Port 8000)
- **Frontend**: Next.js + React (Port 3000)
- **Database**: MySQL

## Struktur Project

```
helpdesk/
├── backend/          # Laravel API
│   ├── app/
│   ├── routes/
│   ├── database/
│   ├── composer.json
│   └── .env.example
├── frontend/         # Next.js Frontend
│   ├── src/
│   ├── package.json
│   └── .env.local.example
└── README.md
```

## Quick Start

### 1. Setup Database

Create database MySQL:

```sql
CREATE DATABASE helpdesk;
```

### 2. Setup Backend (Laravel)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve
```

Backend akan running di `http://localhost:8000`

### 3. Setup Frontend (Next.js)

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Frontend akan running di `http://localhost:3000`

## Development

### Backend Development
- Laravel API Documentation: `http://localhost:8000/api` or `http://localhost:8000`
- API routes di: `backend/routes/api.php`
- Controllers di: `backend/app/Http/Controllers/Api`
- Models di: `backend/app/Models`

### Frontend Development
- Next.js running di: `http://localhost:3000`
- Components di: `frontend/src/components`
- Pages di: `frontend/src/app`
- API client di: `frontend/src/lib/api.ts`

## Environment Variables

### Backend (.env)
```
APP_NAME=Helpdesk
APP_ENV=local
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=helpdesk
DB_USERNAME=root
DB_PASSWORD=
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_APP_NAME=Helpdesk
```

## Commands

### Backend
```bash
# Run migrations
php artisan migrate

# Seed database
php artisan db:seed

# Clear cache
php artisan cache:clear

# Run tests
php artisan test
```

### Frontend
```bash
# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Type check
npm run type-check
```

## Database Migration

Setelah menjalankan `php artisan migrate`, database akan di-setup dengan schema yang diperlukan.

## CORS Configuration

Backend sudah dikonfigurasi untuk menerima request dari frontend. Update `.env` jika diperlukan.

## Support

Jika ada pertanyaan atau kendala, silakan buat issue atau hubungi team.
