# Anime Platform — Frontend Authentication Implementation

You are helping me implement the authentication part of the frontend for my educational project **Anime Platform**.

I am a KBTU student studying backend development and I am a beginner in Vue.js. Respond in English.

**Environment:** Windows, PowerShell, PyCharm.

## 1. Project Context

The frontend is a shared project developed by two students.

- My responsibility: authentication (login, registration, tokens, protected routes, and user roles).
- My teammate's responsibility: anime catalog, anime details, favorites, watchlist, and related components.

The teammate's part is already implemented. Do not rewrite, modify, or interfere with it.

## 2. My Responsibilities

Implement only the following features:

### 2.1. Authentication Store — `src/store/auth.js`

Create a Pinia store called `useAuthStore`.

Required state:

- `token` — authentication token, initialized from `localStorage`.
- `user` — current user object or `null`.

The user object must contain:

```js
{
  id,
  username,
  role
}
```

Required getters:

- `isAuth` — boolean indicating whether a token exists.
- `role` — current user's role.

Required actions:

- `login(data)` — authenticate the user, save the token in the store and `localStorage`, then fetch user information.
- `register(data)` — register a new user.
- `fetchMe()` — retrieve the current user's information from `/auth/me`.
- `logout()` — clear the token and user from the store and remove the token from `localStorage`.

The store must be compatible with the existing `App.vue`, which calls `auth.logout()` when the user clicks the Logout button.

If a token exists after a page reload but user information is missing, call `fetchMe()`. If token validation fails, perform logout.

### 2.2. Axios Instance — `src/actions/api.js`

Create an Axios instance with:

- `baseURL` from `import.meta.env.VITE_API_URL`.
- A request interceptor that adds:

```http
Authorization: Bearer <token>
```

- A response interceptor that handles HTTP 401 by logging out the user and redirecting to `/login`.

Avoid circular imports. Access the Pinia store and router inside interceptor functions rather than at module initialization.

Export either:

```js
export const api = ...
```

or:

```js
export default ...
```

Both export styles are supported by the existing project.

### 2.3. Login and Registration Views

Create or implement:

- `src/views/LoginView.vue`
- `src/views/RegisterView.vue`

Requirements:

- Use Vue 3 Composition API and `<script setup>`.
- Use Ant Design Vue forms.
- Implement form validation.
- Validate required fields, username length, email format, and password length.
- Username: 3–50 characters.
- Email: valid email format.
- Password: minimum 8, maximum 72 characters.
- Registration must include password confirmation.
- Display server errors:
  - 401: `Invalid username or password`.
  - 409: `Username or email is already taken`.
  - 422: display validation messages from the backend.
- Add loading states to submit buttons.

After successful login, redirect to the requested route if a redirect query exists; otherwise, redirect to `/`.

After successful registration, redirect to `/login` and display a success message.

### 2.4. Router Guard — `src/router/index.js`

The routes `/login` and `/register` already exist. Do not recreate or duplicate them.

The router is shared with my teammate. Preserve all existing routes and their configuration.

Implement the authentication guard in the existing router.

Requirements:

- `meta.requiresAuth`: unauthenticated users must be redirected to `/login`.
- `meta.guest`: authenticated users must be redirected to `/`.
- `meta.roles`: restrict access based on the user's role.
- Before checking roles, fetch the current user if a token exists but user information is not loaded.

For example, an admin-only route should use:

```js
meta: {
  requiresAuth: true,
  roles: ['admin']
}
```

Users without the required role must not be allowed to access restricted pages.

### 2.5. User Roles

Support the following roles:

- `user`
- `admin`

Regular users must not have access to admin-only pages.

Admin-only interface elements must be displayed conditionally based on the user's role.

Do not add unnecessary role-management functionality.

## 3. Backend API Contract

The backend is implemented separately. Use the following endpoints.

| Method | Endpoint | Request | Response |
|---|---|---|---|
| POST | `/auth/register` | `{username, email, password}` | 201: user object |
| POST | `/auth/login` | `{username, password}` | 200: `{access_token, token_type}` |
| GET | `/auth/me` | Bearer token | 200: current user |
| GET | `/users` | Admin Bearer token | 200: array of users |

User response:

```js
{
  id,
  username,
  email,
  role
}
```

Backend errors use:

```json
{
  "detail": "Error message"
}
```

For HTTP 422, `detail` may be an array of validation error objects containing a `msg` field.

Handle both error formats.

## 4. Environment Configuration

The frontend `.env` already uses the following configuration:

```env
VITE_API_URL=http://localhost:8000
VITE_USE_BACKEND=true
VITE_USE_MOCK=false
```

Do not modify the teammate's demo mode, mock functionality, or list configuration.

Use `VITE_API_URL` for authentication requests.

## 5. Files You Are Allowed to Modify

Only modify the following files:

```text
src/
  actions/
    api.js
    auth.js
  store/
    auth.js
  router/
    index.js
  views/
    LoginView.vue
    RegisterView.vue
```

You may create an additional authentication guard file if necessary, but keep the shared router integration minimal.

**Important:** Do not modify any other files without asking me first.

In particular, do not touch:

- `actions/jikan.js`
- `actions/lists.js`
- `actions/mock.js`
- `composables/*`
- `components/*`
- `store/catalog.js`
- `store/lists.js`
- `HomeView.vue`
- `AnimeView.vue`
- `FavoritesView.vue`
- `WatchlistView.vue`
- `App.vue`
- `main.js`
- `assets/main.css`

My teammate owns these files.

## 6. Development Rules

- Use Vue 3 Composition API with `<script setup>`.
- Use Pinia for authentication state.
- Use Axios for HTTP requests.
- Use async/await. Do not use `.then()` chains.
- Store the authentication token only in Pinia and `localStorage`.
- Never put the token in a URL.
- Do not duplicate existing functionality.
- Do not change the project architecture or dependencies.
- Keep the implementation simple and appropriate for a student project.
- Explain important decisions, especially the token lifecycle, interceptors, and navigation guards.

## 7. Development Workflow

Work strictly step by step.

After completing each step, stop and wait for my message **"next"** before proceeding.

1. Implement `actions/api.js` and `actions/auth.js`.
2. Implement `store/auth.js`.
3. Implement the router authentication guard.
4. Implement `LoginView.vue`.
5. Implement `RegisterView.vue`.
6. Test the integration with the existing frontend.
7. Perform final authentication checks.

For each step:

- Briefly explain what was implemented and why.
- Show the complete code for the files you created or modified.
- Explain how the code works in simple terms.
- Give me instructions for testing it in the browser.
- Suggest a Git commit message using the `feat:` prefix.

Do not proceed to the next step until I explicitly say **"next"**.

## 8. Final Testing

Verify the following scenarios:

1. Register a new user.
2. Try registering again with the same username or email (409).
3. Log in with an incorrect password (401).
4. Log in with correct credentials.
5. Reload the page — the user must remain authenticated.
6. Access a protected route without a token — redirect to `/login`.
7. Access an admin-only route as a regular user — access denied.
8. Access an admin-only route as an admin — access granted.
9. Log out — token and user information must be cleared.
10. Verify that the teammate's catalog, favorites, and watchlist still work.

## 9. Git Workflow

Work in the existing branch:

```powershell
git branch
```

Use `feature/auth` for authentication commits.

Do not merge branches or create a Pull Request automatically.

Suggest separate commits for meaningful implementation steps. The final integration will be done through a Pull Request.

Do not push anything without my explicit instruction.

**Main priority: implement authentication correctly without breaking or modifying my teammate's existing work.**