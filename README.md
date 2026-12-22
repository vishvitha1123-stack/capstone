# HerSpace – Women Support & Awareness Portal

A MERN-stack project with a React frontend, Express REST API, MongoDB database, and JWT-based admin authentication.

## Features
- Browse women's rights, government schemes, helplines, and support organizations.
- Search resources by title or description and filter by category.
- View resource details and official links/contact numbers.
- Admin login using a password stored as a bcrypt hash.
- Protected admin dashboard with create, edit, and delete operations.
- MongoDB persistence.

## Requirements
- Node.js (LTS recommended)
- npm
- MongoDB local installation or MongoDB Atlas account

## 1. Backend setup

Open a terminal in `herspace/server`:

```bash
npm install
```

Copy `.env.example` to `.env` and update the values:

```env
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/herspace
JWT_SECRET=replace_this_with_a_long_random_secret
ADMIN_NAME=HerSpace Admin
ADMIN_EMAIL=admin@herspace.com
ADMIN_PASSWORD=ChangeThisPassword123!
CLIENT_URL=http://localhost:5173
```

Create the admin account and insert sample resources:

```bash
npm run seed
```

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

## 2. Frontend setup

Open a second terminal in `herspace/client`:

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## 3. Admin login
Use the email and password configured in `server/.env` as `ADMIN_EMAIL` and `ADMIN_PASSWORD`.

Do not share your `.env` file or commit it to GitHub. Change the sample password before using the project beyond local development.

## API routes

| Method | Route | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Admin login |
| GET | `/api/auth/me` | Admin | Current admin |
| GET | `/api/resources` | Public | List/search/filter resources |
| GET | `/api/resources/:id` | Public | Get one resource |
| POST | `/api/resources` | Admin | Create resource |
| PUT | `/api/resources/:id` | Admin | Update resource |
| DELETE | `/api/resources/:id` | Admin | Delete resource |

Optional query parameters for `GET /api/resources`:
- `category=Rights`
- `search=helpline`

## Important notes
- This is an educational project starter, not an emergency service.
- In immediate danger in India, call 112. The Women Helpline 181 may be available depending on the state/service arrangements; verify current details through official government sources.
- Verify all legal, scheme, eligibility, and helpline information with official sources before relying on it.
- The original HTML demo's browser-only storage and hard-coded demo login have been replaced with MongoDB and server-side password verification.
