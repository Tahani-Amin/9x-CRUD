# 9X Markets – User Management

A responsive CRUD application built as part of the 9X Markets frontend assessment. Connects to a live REST API to manage platform users. Designed to match the 9X Markets brand identity.

## Tech Stack

- React + Vite
- React Router
- Axios
- React Hot Toast
- Plain CSS

## Features

### Core
- View all users in a clean data table
- Create new users via a modal form
- Edit existing users with a prefilled form
- Delee users with a custom confirmation modal
- View individual user detail page
- Search users with debounced API calls — no unnecessary requests

### Beyond the Brief
- Filter users by active / inactive status — wired directly to the API
- Server-side pagination using limit and offset query params
- Skeleton loading rows instead of a plain loading spinner
- Stats bar showing total, active and inactive user counts in real time
- Form validation with inline error messages
- Toast notifications for all success and error states
- Custom delete confirmation modal instead of the browser defaul
- Responsive layout that works on mobile, tablet and desktop
- 9X Markets branded UI — dark navbar, green accent palette pulled from the brand logo

## Folder Structure

src/
components/    # Navbar, UserModal, ConfirmModal, StatsBar, SkeletonRow
pages/         # Users, UserDetail
services/      # api.js — all axios calls in one place

## Getting Started

```bash
npm install
npm run dev
```

API base URL is configured in `src/services/api.js`. Connects to the live 9X Markets assessment backend.

## Notes

Search is debounced at 400ms to avoid firing on every  keystroke. Pagination resets to page 1 on every new search or filter change. All API errors are caught and surfaced via toast notifications so the UI never breaks without cause or clear indicator.