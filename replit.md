# CreditClear - Credit Repair Service Platform

## Overview

CreditClear is a credit repair service landing page application that helps users clear delinquent accounts from their credit reports. The platform features an AI-powered chat widget for lead generation, informational pages about services, and a FAQ section. The application captures leads through conversational AI interactions and stores them in a PostgreSQL database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **Styling**: Tailwind CSS v4 with CSS variables for theming
- **UI Components**: shadcn/ui component library (New York style variant)
- **State Management**: TanStack React Query for server state
- **Animations**: Framer Motion for page transitions and effects
- **Build Tool**: Vite with custom plugins for Replit integration

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful JSON APIs under `/api/*` prefix
- **AI Integration**: OpenAI API through Replit AI Integrations for chat functionality
- **Build**: esbuild for production bundling with selective dependency bundling

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Migrations**: Drizzle Kit manages migrations in `./migrations` directory
- **Tables**:
  - `users` - Basic user authentication (id, username, password)
  - `conversations` - Chat conversation sessions
  - `messages` - Individual chat messages linked to conversations
  - `leads` - Captured lead information (name, email, phone, notes, linked to conversations)

### AI Chat Integration
- Located in `server/replit_integrations/chat/` directory
- Provides conversational AI for credit repair inquiries
- Streams responses using Server-Sent Events (SSE)
- Stores conversation history in PostgreSQL for context
- Additional integrations available for audio/voice chat, image generation, and batch processing

### Key Design Patterns
- **Monorepo Structure**: Client (`client/`), server (`server/`), and shared code (`shared/`) in single repository
- **Path Aliases**: `@/*` maps to client source, `@shared/*` maps to shared code
- **Validation**: Zod schemas with drizzle-zod for type-safe API validation
- **Development**: Hot module replacement with Vite dev server proxied through Express

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and migrations

### AI Services
- **OpenAI API**: Chat completions, speech-to-text, text-to-speech, image generation
- **Environment Variables**: `AI_INTEGRATIONS_OPENAI_API_KEY` and `AI_INTEGRATIONS_OPENAI_BASE_URL` for Replit AI proxy

### Frontend Libraries
- **Radix UI**: Headless UI primitives for accessible components
- **Lucide React**: Icon library
- **React Hook Form**: Form handling with Zod resolver validation

### Replit-Specific Plugins
- `@replit/vite-plugin-runtime-error-modal`: Development error overlay
- `@replit/vite-plugin-cartographer`: Development tooling
- `@replit/vite-plugin-dev-banner`: Development environment indicator
- Custom `vite-plugin-meta-images`: OpenGraph image URL handling for deployments