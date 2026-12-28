# Recycle AI Frontend (React + Vite)

This is a frontend add-on intended to be merged into your existing Vite React project.

## Included screens

1. Landing / Home
2. Login
3. Registration
4. General User Dashboard
5. User Profile
6. Waste Classification
7. Classification Result & AI Recommendation
8. Recycling Facilities
9. Collection Request
10. Collection Request Tracking
11. Activity History & Eco-Points
12. Administrator Dashboard
13. User Management
14. Facility Management
15. Collection Request & Activity Management

## How to add it to your existing project

1. Make a backup of your current project.
2. Extract this ZIP.
3. Copy the `src` folder into your existing Vite project.
4. If prompted, merge the folders. Do not delete your backend, database, or existing project files.
5. Make sure your project has these dependencies:

```bash
npm install react-router-dom axios lucide-react
```

6. In the root of your Vite project, create `.env` (or copy `.env.example` and rename it to `.env`).
7. Set the API base URL supplied by your backend teammate:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

8. Start the frontend:

```bash
npm run dev
```

## API endpoints used by default

The endpoint paths are centralized in `src/services/api.js`. Update them to match your actual backend routes.

| Feature | Default method and path |
|---|---|
| Login | POST `/auth/login` |
| Registration | POST `/auth/register` |
| Logout | POST `/auth/logout` |
| User profile | GET/PUT `/user/profile` |
| User dashboard | GET `/user/dashboard` |
| AI classification | POST `/waste/classify` (multipart field: `image`) |
| Facilities | GET `/facilities` |
| Collection request | GET/POST `/collection-requests` |
| User activities | GET `/user/activities` |
| Admin dashboard | GET `/admin/dashboard` |
| User management | GET/POST/DELETE `/admin/users` |
| Facility management | GET/POST/DELETE `/admin/facilities` |
| Admin requests | GET/POST/DELETE `/admin/collection-requests` |

These are starter endpoint names, not a claim that your backend already implements them. Confirm the routes and request/response field names with your teammates.

## Expected authentication response

The login code looks for a token in `token`, `access_token`, or `data.token`. It looks for the user in `user`, `data.user`, or `data`. If your backend uses a different response format, adjust `src/context/AuthContext.jsx`.

The frontend sends the saved token as:

`Authorization: Bearer YOUR_TOKEN`

If your backend uses cookie sessions instead of JWT, configure Axios with `withCredentials: true` and adjust the authentication context and CORS settings accordingly.

## Important integration notes

- The frontend does not create or replace your database.
- No fake dashboard records are inserted. If the API returns no records, the pages show empty states.
- Admin pages require the logged-in user object to have `role: "admin"`.
- Configure backend CORS to allow your Vite development origin (usually `http://localhost:5173`).
- Backend validation errors are shown to the user where possible.
- Update endpoint paths and payload names to match your team's API documentation.

## Suggested Git commit

`Added Recycle AI frontend pages and API integration`
