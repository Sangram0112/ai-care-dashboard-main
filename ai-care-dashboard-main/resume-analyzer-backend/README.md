# Resume Analyzer Backend

## Setup
```bash
npm install
cp .env.example .env   # edit with your MongoDB URI & SMTP settings
npm run dev
```

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| POST | /api/auth/forgot-password | Send reset email |
| PUT | /api/auth/reset-password/:token | Reset password |

### Users (protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/users | List all (admin+) |
| GET | /api/users/:id | Get one |
| PUT | /api/users/:id | Update |
| DELETE | /api/users/:id | Delete (superadmin) |

### Resumes (protected)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/resumes | List resumes |
| POST | /api/resumes | Create resume |
| PUT | /api/resumes/:id | Update resume |
| DELETE | /api/resumes/:id | Delete resume |
