# Contributing

Panduan untuk berkontribusi pada project ini.

## Git Workflow

1. Create branch baru dari `main`
   ```bash
   git checkout -b feature/nama-feature
   ```

2. Make changes dan commit
   ```bash
   git add .
   git commit -m "feat: description of changes"
   ```

3. Push dan create Pull Request
   ```bash
   git push origin feature/nama-feature
   ```

## Code Style

- PHP (Laravel): PSR-12
- JavaScript/TypeScript: ESLint + Prettier
- Use meaningful commit messages

## Testing

Backend:
```bash
cd backend
php artisan test
```

Frontend:
```bash
cd frontend
npm test
```

## Development Tips

- Always run database migrations after pulling changes
- Update dependencies regularly with `composer update` and `npm update`
- Clear caches: `php artisan cache:clear`
- Use `.env.local` untuk local configuration yang tidak di-commit

## Issues dan Pull Requests

- Jelaskan perubahan dengan detail
- Include screenshots untuk UI changes
- Test changes sebelum membuat PR
- Gunakan descriptive branch names
