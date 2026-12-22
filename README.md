# Medical Platform Web

Web-based admin panel for the Medical Platform (Vue 3, Vite, Vuetify, Pinia, Vue Router, vue-i18n). It is part of a diploma project, together with:

- `medical-platform-backend`: Spring Boot (Kotlin) API
- `medical-platform-mobile`: Kotlin Multiplatform app for patients and doctors (Android, Desktop)

> **Status:** UI preview with made-up data. It isn't connected to the backend, and the login page doesn't protect anything yet, so don't publish it as a working panel.

## Prerequisites

- Node.js 22.18+ or 24.12+
- npm

The backend isn't needed yet.

## Start

1. Install the dependencies:

   ```powershell
   npm install
   ```

2. Run the development server:

   ```powershell
   npm run dev
   ```

   The app opens at http://localhost:5173 (Vite uses the next free port if it is taken).

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |

## Screens

| Screen | Path | Contents |
|---|---|---|
| Login | `/login` | Email and password, then a 6-digit code. Preview only: any valid input works, and the code `000000` shows the error |
| Dashboard | `/` | Doctor and specialization counts, doctors waiting for approval |
| Doctors | `/doctors` | Search, status filter, details, approve or revoke |
| Specializations | `/specializations` | Search, add, edit, delete |

The interface is in Slovak (default) and English. Changes to the data last until the page is reloaded.

## Project structure

| Path | Contents |
|---|---|
| `src/layouts/` | Shared page layout with the sidebar and top bar |
| `src/views/` | Screens |
| `src/components/` | `common/` (reusable), `layout/`, and components for each feature |
| `src/stores/` | Pinia stores; `feedback.js` handles loading, success and error messages |
| `src/mocks/` | Made-up data and `api.js`, the stand-in for the backend |
| `src/constants/` | Menu items and doctor statuses |
| `src/locales/` | Translations (`sk.json`, `en.json`) |
| `src/plugins/` | Vuetify theme and vue-i18n setup |
| `src/router/` | Routes |

`@` is an alias for `src`, for example `import router from '@/router'`.

## Connecting the backend

Next steps: real login with an emailed code (the backend doesn't support the code yet and must not return tokens before it is verified), an admin-only route guard, and real requests instead of `src/mocks/api.js`. The backend already restricts these actions to `ROLE_ADMIN`:

| Feature | Endpoint |
|---|---|
| Change a doctor's approval status | `POST /api/doctors/approval` |
| Create a specialization | `POST /api/specializations` |
| Update a specialization | `PUT /api/specializations/{id}` |
| Delete a specialization | `DELETE /api/specializations/{id}` |

## Security

The platform handles sensitive patient data, so:

- **No secrets in this project.** Everything in the frontend, including `VITE_*` variables, is visible to its visitors. The Firebase service-account JSON and `JWT_SECRET_BASE64` belong only on the backend.
- **The server decides access.** Hiding a page or button is only for convenience; the backend must check every request.
- **Never log sensitive data.** No tokens, personal details or medical content in the browser console.

## IDE setup

[VS Code](https://code.visualstudio.com/) with the [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) extension (disable Vetur).
