# Klipy - AI Video Generation

A modern, production-ready frontend for an AI video generation web app (CapCut AI–like).

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** (Vercel UI components)
- **Zustand** (state management)
- **Axios** (API client)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
npm install
```

### Environment

Copy the example env file:

```bash
cp .env.example .env.local
```

Edit `.env.local` and set your API URL:

```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── (auth)/          # Auth routes (login, signup)
│   ├── (dashboard)/     # Protected dashboard routes
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Landing page
│   └── globals.css
├── components/
│   ├── auth/            # Auth guard
│   ├── layout/          # App header
│   ├── providers/       # Auth, theme providers
│   └── ui/              # shadcn components
├── hooks/               # useVideoPolling, etc.
├── lib/
│   ├── api.ts           # API service layer
│   └── utils.ts
└── store/               # Zustand stores
```

## API Integration

The frontend expects a REST API with these endpoints:

### Auth
- `POST /api/auth/login` - `{ email, password }` → `{ token, user }`
- `POST /api/auth/signup` - `{ email, password, name }` → `{ token, user }`
- `GET /api/auth/me` - Headers: `Authorization: Bearer <token>` → `{ user }`

### Videos
- `GET /api/videos` - List user videos
- `GET /api/videos/:id` - Get video details
- `POST /api/videos` - Create video - `{ script, voiceId }` → `{ id, status }`
- `DELETE /api/videos/:id` - Delete video

### Voices
- `GET /api/voices` - List available AI voices

### Video object
```json
{
  "id": "string",
  "title": "string",
  "status": "pending" | "processing" | "completed" | "failed",
  "thumbnailUrl": "string?",
  "videoUrl": "string?",
  "duration": "number?",
  "createdAt": "ISO date",
  "updatedAt": "ISO date"
}
```

## Features

- **Landing page** - Hero, feature highlights, CTA
- **Auth** - Login, Signup with protected routes
- **Dashboard** - Video list with status badges
- **Create Video** - Script input, voice selection, generate with progress
- **Video Detail** - Preview, download, regenerate
- **Profile** - Account settings
- **Dark mode** - System/light/dark toggle
- **Toast notifications** - Success/error feedback
- **Loading states** - Skeletons, progress indicators
