# MediCarePlus - Medical Clinic Website

## Overview

MediCarePlus is a modern healthcare clinic website built as a full-stack TypeScript application. It features a React frontend with a responsive design, an Express backend API, and PostgreSQL database integration. The site provides information about medical services, doctor profiles, and includes a contact form for patient inquiries. Email notifications are sent via Resend when contact forms are submitted.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: 
  - Zustand for UI state (mobile menu, theme toggles)
  - TanStack React Query for server state and API caching
- **Styling**: Tailwind CSS with custom medical theme (blue/teal color palette)
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for page transitions and interactions
- **Forms**: React Hook Form with Zod validation
- **Fonts**: Inter (body) and Plus Jakarta Sans (headings)

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ESM modules
- **API Pattern**: REST endpoints defined in shared route schema
- **Build Tool**: esbuild for server bundling, Vite for client

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` - shared between client and server
- **Validation**: Zod schemas generated from Drizzle schema via drizzle-zod
- **Migrations**: Drizzle Kit with `db:push` command

### Project Structure
```
├── client/           # React frontend
│   └── src/
│       ├── components/   # UI components (shadcn + custom)
│       ├── pages/        # Route pages (Home, About, Services, Contact)
│       ├── hooks/        # Custom hooks (use-contact, use-toast)
│       ├── store/        # Zustand stores
│       └── layout/       # Layout wrappers
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route handlers
│   ├── storage.ts    # Data storage abstraction
│   └── db.ts         # Database connection
├── shared/           # Shared code between client/server
│   ├── schema.ts     # Drizzle database schema
│   └── routes.ts     # API route definitions with Zod schemas
└── migrations/       # Drizzle database migrations
```

### Key Design Decisions

1. **Shared Schema Pattern**: Database schema and API types are defined once in `shared/` and used by both frontend and backend, ensuring type safety across the stack.

2. **In-Memory Storage Fallback**: The storage layer uses `MemStorage` class that can operate without a database, with the interface designed for easy PostgreSQL integration.

3. **Component Library**: Uses shadcn/ui with "new-york" style variant, providing accessible, customizable components built on Radix UI primitives.

4. **Medical Theme**: Custom Tailwind configuration with healthcare-appropriate colors (trustworthy blue primary, fresh teal secondary) and professional typography.

## External Dependencies

### Database
- **PostgreSQL**: Primary database via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and migrations
- **connect-pg-simple**: Session storage (available but not currently used)

### Email Service
- **Resend**: Email delivery for contact form notifications
- **Environment Variable**: `RESEND_API_KEY` (optional - gracefully degrades if missing)
- **Recipient**: Configured via `CLINIC_EMAIL_RECIPIENT` env var

### Third-Party UI Libraries
- **Radix UI**: Accessible primitive components (dialogs, dropdowns, forms)
- **Framer Motion**: Animation library for page transitions
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel functionality
- **React Day Picker**: Calendar component

### Development Tools
- **Vite**: Frontend dev server and build tool
- **esbuild**: Server bundling for production
- **Replit Plugins**: Dev banner, cartographer, runtime error overlay