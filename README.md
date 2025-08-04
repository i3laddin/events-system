# Event Management System

A clean app to create, view, and RSVP to events, built with NestJS and Next.js.

## Setup

1. **Clone it**:
   ```bash
   git clone https://github.com/i3laddin/events-system.git
   cd events-system
   ```

2. **Docker (easiest)**:
   - Got Docker? Run:
     ```bash
     docker-compose up --build
     ```
   - Backend: `http://localhost:4000`, Frontend: `http://localhost:3000`.

3. **Manual Setup**:
   - **Backend** (`/backend`):
     - `npm install`
     - Add `.env`:
       ```
       MONGO_URI=connection-string
       JWT_SECRET=your-secret-here
       PORT=4000
       ```
     - Run: `npm run start:dev`
   - **Frontend** (`/frontend`):
     - `npm install`
     - Add `.env.local`:
       ```
       NEXT_PUBLIC_API_URL=http://localhost:4000
       ```
     - Run: `npm run dev`

4. **Open it**:
   - Hit `http://localhost:3000`, sign up, and start creating events.



## Real-Time Features

The app uses **Socket.IO** to deliver seamless, real-time user experiences across the platform.

### Event Creation
- **Event Creation**: When a new event is created, it instantly appears in the event lists on the homepage and "My Events" page, keeping users up-to-date without refreshing.

### RSVP Updates
- **RSVP Updates**: RSVP changes (e.g., joining or canceling an event) are reflected in real-time across all event lists (`EventsList`) and the event details page, showing updated attendee counts instantly.

---

## API Endpoints

### Auth
- **POST /auth/signup**: Register (`{name, email, password}`)
  - Returns: `{successful: boolean}`
  - Status: 201, 400
- **POST /auth/login**: Login, sets JWT cookie
  - Returns: `{successful: boolean}`
  - Status: 200, 401
- **GET /auth/me**: Get user (needs JWT)
  - Returns: `{email, name}`
  - Status: 200, 401
- **POST /auth/logout**: Clear JWT
  - Returns: `{message: string}`
  - Status: 200

### Events
- **GET /events?page=<num>&limit=<num>**: List events
  - Returns: `{data: Event[], total: number}`
  - Status: 200
- **POST /events**: Create event (needs JWT)
  - Body: `{title, description, date, location, maxAttendees}`
  - Returns: `Event`
  - Status: 201, 400, 401
- **GET /events/:id**: Event details
  - Returns: `Event & {alreadyRSVPed: boolean}`
  - Status: 200, 404
- **GET /events/my?page=<num>&limit=<num>**: User’s events (needs JWT)
  - Returns: `{data: Event[], total: number}`
  - Status: 200, 401

### RSVP
- **POST /events/:id/rsvp**: RSVP (needs JWT)
  - Returns: `RSVP`
  - Status: 201, 400, 401, 404
- **DELETE /events/:id/rsvp**: Cancel RSVP (needs JWT)
  - Returns: `{message: string}`
  - Status: 200, 404, 401

**Models**:
- **Event**: `{_id, title, description, date, location, maxAttendees, createdBy, createdAt, rsvpCount}`
- **RSVP**: `{id, eventId, userEmail, userName, createdAt}`

## Tech Stack
- NestJS, TypeScript, MongoDB (Mongoose), Socket.IO for real-time.
- Next.js, TypeScript, styled-components, Socket.IO client.
- Docker for easy setup.

## Assumptions
- Simple JWT-based authentication with HTTP-only cookies for secure session management.
- Real-time updates via Socket.IO for new event creation and RSVP changes, reflected in event lists and details pages.
- Reusable components (`Card`, `Button`, `FormField`) and hooks (`useAuth`, `useCreateEventForm`, `useRealTimeEvents`) for modular, maintainable frontend code.
- Accessibility enhanced with ARIA attributes across interactive components.
- Jest tests implemented for backend auth endpoints (`/auth/signup`, `/auth/login`) and frontend `CreateEventForm` to ensure core functionality.
- Server components used for `HomePage` and event pages (`/events/[id]`, `MyEventsPage`) to optimize SEO and performance.
- Unified API client in `lib/events.ts` for consistent backend communication.

## Future Improvements
- Add more Jest tests for advanced logic.
- Cache event lists.
- Beef up security (refresh tokens, rate limiting).
- Improve forms with inline validation.