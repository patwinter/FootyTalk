# BluffBall - AFL Phrase Generator

## Overview

BluffBall is a lightweight frontend web application that generates Australian Football League (AFL) commentary wisdom inspired by the classic IT Crowd joke "The thing about Arsenal, they always try to walk it in." The app features a cartoon AFL football mascot and allows users to select AFL teams and response types (season prospects, match results, injury issues) to generate authentic AFL commentary by calling external backend services. Built with React frontend that calls separate Python FastAPI backend services for wisdom generation and AFL results data.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with custom retro color scheme and CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation resolvers

### Backend Architecture - External Services Approach
- **Python FastAPI Service**: Separate Python backend service for AFL wisdom generation
  - Runs on port 8000 with `/api/teams`, `/api/wisdom/generate`, `/api/afl-results` endpoints
  - Uses Pydantic models for type safety and request validation
  - Contains comprehensive AFL wisdom templates organized by response type
  - CORS enabled for frontend integration
- **Lightweight Frontend**: React app calls external services directly
  - External API client with fallback mechanisms when services unavailable
  - Mock data responses for development and demonstration
  - Configurable service URLs for different environments
- **Service-Oriented Architecture**: Separates concerns between frontend and specialized backend services

### Data Storage
- **Database**: PostgreSQL with Neon Database serverless driver
- **ORM**: Drizzle ORM with schema-first approach
- **Schema Design**: 
  - Teams table with AFL team details and colors
  - Matches table for historical match data with scores and venues
  - Phrases table containing templates for classic and modern commentary styles
- **Migrations**: Drizzle Kit for database schema migrations and management
- **Fallback Storage**: In-memory storage implementation for development/testing

### Key Features
- **Team Management**: Complete AFL team database with colors and short names
- **Match History**: Storage and retrieval of recent AFL matches with scores and venues  
- **Phrase Generation**: Dynamic generation of classic and modern AFL commentary using template substitution
- **Responsive Design**: Mobile-first responsive design with custom retro aesthetic
- **Social Sharing**: Copy-to-clipboard and social media sharing functionality for generated phrases

### Development Tools
- **Build System**: Vite with React plugin and TypeScript support
- **Code Quality**: Strict TypeScript configuration with path aliases
- **Development Experience**: Replit integration with runtime error overlay
- **Styling**: PostCSS with Tailwind CSS and Autoprefixer
- **Containerization**: Docker support for both frontend and backend services
- **Orchestration**: Docker Compose for multi-service deployment

### Docker Configuration
- **Frontend Container**: Nginx-based container serving built React app
- **Backend Container**: Python FastAPI service with uvicorn server
- **Multi-Stage Build**: Optimized production builds with minimal image sizes
- **Service Separation**: Independent scaling and deployment of frontend/backend
- **Development Mode**: Vite dev server for hot module replacement

## External Dependencies

### Core Framework Dependencies
- **@tanstack/react-query**: Server state management and caching
- **wouter**: Lightweight routing library for React applications
- **fastapi**: Python web framework for backend API services (external service)
- **uvicorn**: ASGI server for Python FastAPI backend

### External Service Integration
- **External API Client**: Custom client for calling Python FastAPI services
- **Fallback System**: Mock data responses when external services unavailable
- **Service Discovery**: Configurable service URLs for different environments

### UI Component Libraries  
- **@radix-ui/***: Comprehensive set of accessible UI primitives (20+ components)
- **tailwindcss**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Utility for creating type-safe component variants
- **clsx**: Conditional CSS class name utility

### Development Tools
- **vite**: Fast build tool with hot module replacement
- **typescript**: Static type checking and enhanced development experience
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for Replit
- **@replit/vite-plugin-cartographer**: Replit-specific development enhancements

### Additional Utilities
- **date-fns**: Date manipulation and formatting library
- **react-hook-form**: Performant form library with minimal re-renders
- **embla-carousel-react**: Carousel component for enhanced UI interactions
- **cmdk**: Command menu component for better user experience