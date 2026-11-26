# Helpdesk Frontend - Next.js + React JS

Frontend application untuk sistem helpdesk menggunakan Next.js, React JS, dan Tailwind CSS.

## Instalasi

1. Install dependencies:

```bash
cd frontend
npm install
```

2. Setup environment variables:

```bash
cp .env.local.example .env.local
```

3. Edit `.env.local` sesuaikan dengan konfigurasi backend

4. Jalankan development server:

```bash
npm run dev
```

Frontend dapat diakses di `http://localhost:3000`

## Development

### Build

```bash
npm run build
```

### Production

```bash
npm run start
```

### Lint

```bash
npm run lint
```

## API Configuration

Update environment variable di `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```
