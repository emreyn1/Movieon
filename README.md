# 🎬 Movieon - Free Movies & TV Shows Streaming

<div align="center">

# 🎬 Movieon

**A modern, free streaming platform for movies and TV shows built with cutting-edge web technologies**

[![GitHub stars](https://img.shields.io/github/stars/emreyn1/movieon?style=social&label=Star)](https://github.com/emreyn1/movieon)
[![GitHub forks](https://img.shields.io/github/forks/emreyn1/movieon?style=social&label=Fork)](https://github.com/emreyn1/movieon/fork)
[![GitHub watchers](https://img.shields.io/github/watchers/emreyn1/movieon?style=social&label=Watch)](https://github.com/emreyn1/movieon)

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8)](https://tailwindcss.com/)
[![Hero UI](https://img.shields.io/badge/Hero_UI-2.8-000000)](https://heroui.com/)
[![Supabase](https://img.shields.io/badge/Supabase-2.56-3ecf8e)](https://supabase.com/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

[Features](#-features) • [Demo](#-demo) • [Tech Stack](#-tech-stack) • [Screenshots](#-screenshots) • [Getting Started](#-getting-started)

**⭐ Star this repo if you find it useful!**

  </div>

---

## 📸 Screenshots

   <div align="center">

### Homepage
![Homepage](public/screenshots/homepage.png)
*Modern homepage with trending movies, categories, and seamless browsing experience*

</div>

---

## ✨ Features

### 🎬 Content Discovery
- **Browse Movies & TV Shows**: Explore a vast library of movies and TV shows with rich metadata
- **Trending Content**: Discover what's popular and trending in real-time
- **Category Filtering**: Browse by genres, popularity, ratings, and release dates
- **Search Functionality**: Powerful search to find movies, TV shows, actors, and genres
- **Detailed Information**: Comprehensive movie/TV show details with cast, crew, and trailers

### 📱 User Experience
- **Responsive Design**: Perfect experience on mobile, tablet, and desktop devices
- **Light & Dark Mode**: Seamless theme switching with system preference support
- **Progressive Web App**: Installable PWA with offline capabilities
- **Smooth Navigation**: Fast loading and intuitive user interface
- **Modern UI**: Glassmorphism effects and gradient backgrounds

### 👤 Personal Features
- **User Authentication**: Secure login/signup with Supabase
- **Personal Library**: Create and manage your watchlist and favorites
- **Watch History**: Track what you've watched and continue where you left off
- **User Profiles**: Personalized experience with account management
- **Bookmarks**: Save movies and shows for later viewing

### 🎯 Content Management
- **Rich Metadata**: Detailed information from TMDB API
- **Video Playback**: Integrated video player with multiple sources
- **Image Galleries**: High-quality posters, backdrops, and actor photos
- **Ratings & Reviews**: User ratings and community reviews
- **Social Sharing**: Share movies and TV shows with friends

### 🔧 Technical Features
- **Type Safety**: Full TypeScript support for reliable development
- **Performance Optimized**: Fast loading with code splitting and lazy loading
- **SEO Friendly**: Server-side rendering for better search engine visibility
- **API Integration**: Seamless integration with TMDB and Supabase
- **Error Handling**: Comprehensive error handling and user feedback

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Components**: [Hero UI 2.8](https://heroui.com/) + Custom Components
- **TypeScript**: [TypeScript 5](https://www.typescriptlang.org/)
- **State Management**: [TanStack Query](https://tanstack.com/query/) for server state
- **Database**: [Supabase](https://supabase.com/) for auth and data
- **API**: [TMDB API](https://www.themoviedb.org/) for movie data
- **Deployment**: [Vercel](https://vercel.com/) for hosting

---

## 🌐 Demo

**Live Demo**: [Visit Movieon](https://movieonn.vercel.app)

> **Note**: Make sure to set up all environment variables for full functionality.

---

## 🏗️ Architecture Overview

This application is built with a modern, scalable architecture:

- **Frontend**: Next.js 15 with App Router, React 19 Server Components, TypeScript
- **Backend**: Next.js API Routes (serverless functions)
- **Database**: Supabase with PostgreSQL and real-time subscriptions
- **Authentication**: Supabase Auth with email/password and social login
- **Content API**: TMDB API for movie and TV show data
- **State Management**: React Hooks + TanStack Query
- **Styling**: Tailwind CSS with custom design system
- **Deployment**: Vercel for global CDN and edge functions

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Node.js** 18.x or higher ([Download](https://nodejs.org/))
- **npm** 10.x or higher (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/emreyn1/movieon.git
cd movieon
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
# TMDB API
TMDB_API_KEY=your_tmdb_api_key

# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# NextAuth (Optional)
NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000
```

4. **Set up Supabase**

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref your-project-ref

# Push database schema
supabase db push
```

5. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Environment Variables Setup

For detailed instructions on setting up each service:

- 📄 [TMDB API Setup](./TMDB_SETUP.md)
- 🔐 [Supabase Setup](./SUPABASE_SETUP.md)
- 🌐 [Environment Variables](./ENV_SETUP.md)

---

## 🎯 How to Use

### Getting Started

1. **Visit the Application**: Open the live demo or run locally
2. **Browse Content**: Explore movies and TV shows on the homepage
3. **Search**: Use the search bar to find specific content
4. **Sign Up**: Create an account to access personal features
5. **Create Library**: Add movies and shows to your watchlist
6. **Watch Content**: Click on any movie/TV show to start watching

### Key Features

- **Browse Categories**: Explore trending, popular, top-rated content
- **Detailed Pages**: View comprehensive information about movies and shows
- **User Dashboard**: Manage your watchlist, favorites, and history
- **Responsive Player**: Watch content with an integrated video player
- **Social Features**: Share and discuss content with other users

---

## 🚀 Performance

- **Fast Loading**: Optimized bundle size with code splitting
- **Server Components**: React Server Components for better performance
- **Image Optimization**: Next.js Image component for optimized images
- **Caching**: TanStack Query for efficient data caching
- **SEO**: Server-side rendering for better search visibility
- **PWA**: Installable app with offline capabilities

---

## 🔒 Security Features

- ✅ **Secure Authentication**: Supabase Auth with JWT tokens
- ✅ **Input Validation**: Form validation and data sanitization
- ✅ **API Security**: Secure API routes with authentication
- ✅ **Type Safety**: Full TypeScript support for security
- ✅ **Environment Variables**: Secure handling of sensitive data
- ✅ **HTTPS**: Secure connections with SSL certificates

---

## 📁 Project Structure

```
movieon/
├── app/                          # Next.js App Router
│   ├── (root)/                   # Main route group
│   │   ├── page.tsx             # Homepage
│   │   ├── movie/               # Movie routes
│   │   │   └── [id]/           # Movie detail page
│   │   ├── tv/                 # TV show routes
│   │   │   └── [id]/           # TV show detail page
│   │   ├── search/             # Search page
│   │   ├── library/            # User library
│   │   └── auth/               # Authentication pages
│   ├── api/                     # API routes
│   │   └── auth/               # Supabase auth routes
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Global styles
├── components/                   # React components
│   ├── ui/                     # Hero UI components
│   ├── sections/               # Page sections
│   │   ├── Home/              # Homepage components
│   │   ├── Movie/             # Movie components
│   │   ├── TV/                # TV show components
│   │   └── Auth/              # Auth components
│   ├── layout/                 # Layout components
│   └── other/                  # Utility components
├── lib/                         # Utility functions
│   ├── actions.ts              # Server actions
│   ├── utils.ts                # Helper functions
│   ├── constants.ts            # App constants
│   └── parsers.ts              # Data parsers
├── hooks/                       # Custom React hooks
│   ├── useSupabaseUser.ts      # User authentication
│   ├── useFetchDiscoverMovies.ts # Movie discovery
│   └── useDeviceVibration.ts    # Device features
├── types/                       # TypeScript types
│   ├── index.ts                # Main types
│   ├── movie.ts                # Movie types
│   └── component.ts            # Component types
├── utils/                       # Utility modules
│   ├── supabase/               # Supabase utilities
│   ├── players.ts              # Video player utilities
│   ├── icons.ts                # Icon utilities
│   └── helpers.ts              # Helper functions
├── public/                      # Static assets
│   ├── screenshots/            # Screenshots
│   └── icons/                  # App icons
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS configuration
└── tsconfig.json               # TypeScript configuration
```

---

## 🧪 Development

### Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type checking
npm run type-check
```

### Development Guidelines

- **Code Style**: Follow the existing TypeScript and React patterns
- **Component Structure**: Use functional components with hooks
- **Styling**: Use Tailwind CSS classes and Hero UI components
- **State Management**: Use TanStack Query for server state
- **Error Handling**: Implement proper error boundaries

---

## 🚀 Deployment

### Deploy to Vercel (Recommended)

The easiest way to deploy this Next.js app is using [Vercel](https://vercel.com/):

1. **Push your code to GitHub**

```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

2. **Import to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Click "Add New Project"
   - Import your GitHub repository
   - Configure project settings:
     - **Framework Preset:** Next.js
     - **Build Command:** `npm run build`
     - **Output Directory:** (leave empty)

3. **Add Environment Variables**
   - Add all environment variables from your `.env.local` file
   - Make sure to add them for all environments (Production, Preview, Development)

4. **Deploy!**
   - Click "Deploy"
   - Wait for the build to complete
   - Your app will be live at `https://movieon.vercel.app`

### Environment Variables on Vercel

For detailed Vercel deployment instructions:

- 📄 [Vercel Deployment Guide](./VERCEL_DEPLOY.md)
- 🔧 [Vercel Environment Variables](./VERCEL_ENV_VARS.md)

---

## 📝 Important Notes

- **TMDB API**: You need a TMDB API key for movie data
- **Supabase Setup**: Database schema is included in the supabase folder
- **Environment Variables**: All environment variables must be set for functionality
- **PWA Features**: Service worker is configured for offline capabilities

---

## 🔒 Privacy & Security

- ✅ **Secure Authentication**: Supabase Auth with secure tokens
- ✅ **No Tracking**: No analytics or tracking by default
- ✅ **Data Privacy**: User data stored securely in Supabase
- ✅ **API Security**: Secure API calls with authentication
- ✅ **Environment Security**: Sensitive data stored as environment variables

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

Built with amazing open-source technologies:

- [Next.js](https://nextjs.org/) - The React Framework
- [React](https://react.dev/) - UI Library
- [Tailwind CSS](https://tailwindcss.com/) - Styling Framework
- [Hero UI](https://heroui.com/) - UI Components
- [Supabase](https://supabase.com/) - Backend as a Service
- [TMDB](https://www.themoviedb.org/) - Movie Database API
- [TypeScript](https://www.typescriptlang.org/) - Type Safety

---

<div align="center">

## ⭐ Like this project? Give it a star!

[![Star History Chart](https://api.star-history.com/svg?repos=emreyn1/movieon&type=Date)](https://star-history.com/#emreyn1/movieon&Date)

**Star this repo to show your support!** ⭐

---

<div align="center">

**Built with ❤️ by Emre**

</div>
