# Library Management System - Backend

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables in `.env`:
- `DATABASE_URL`: Supabase PostgreSQL connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `PORT`: Server port (default: 4000)
- `CORS_ORIGIN`: Frontend URL (default: http://localhost:3000)

3. Generate Prisma Client:
```bash
npm run prisma:generate
```

4. Run migrations (if needed):
```bash
npm run prisma:migrate
```

5. Start development server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Đăng ký tài khoản mới

## Tech Stack
- Node.js (v18+)
- Express.js
- Prisma ORM
- PostgreSQL (Supabase)
- Joi (Validation)
- bcrypt (Password hashing)
- jsonwebtoken (JWT)

