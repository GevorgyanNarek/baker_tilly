# Business Consult

Corporate website for **Business Consult CJSC** — professional accounting, audit, and business consulting services in Yerevan, Armenia.

## Tech Stack

**Frontend**
- [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [React Router v6](https://reactrouter.com/)

**Backend**
- [Node.js](https://nodejs.org/) + [Express](https://expressjs.com/)
- [Nodemailer](https://nodemailer.com/) (Gmail SMTP)
- [express-rate-limit](https://github.com/express-rate-limit/express-rate-limit)
- [express-validator](https://express-validator.github.io/)
- [Winston](https://github.com/winstonjs/winston) + [Morgan](https://github.com/expressjs/morgan)

## Getting Started

**Prerequisites:** Node.js 18+ and npm

```sh
# Clone the repository
git clone <YOUR_GIT_URL>
cd baker-tilly

# Install frontend dependencies
npm install

# Install backend dependencies
cd server && npm install && cd ..

# Copy env files and fill in your credentials
cp .env.example .env
cp server/.env.example server/.env

# Start frontend (in one terminal)
npm run dev

# Start backend (in another terminal)
cd server && npm run dev
```

## Available Scripts

**Frontend** (run from root)

| Command | Description |
|---|---|
| `npm run dev` | Start frontend dev server (port 8080) |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |

**Backend** (run from `/server`)

| Command | Description |
|---|---|
| `npm run dev` | Start backend with file watching (port 3000) |
| `npm start` | Start backend in production mode |

## Project Structure

```
├── src/
│   ├── assets/          # Images and styles
│   ├── components/      # Shared UI components
│   ├── contexts/        # React context (language)
│   ├── hooks/           # Custom hooks
│   ├── pages/           # Page components
│   └── translations/    # EN / HY / RU translations
├── server/
│   ├── index.js         # Express app entry point
│   ├── .env.example     # Backend env template
│   └── logs/            # Request and error logs (git-ignored)
└── public/              # Static assets (robots.txt, sitemap.xml)
```

## Environment Variables

**Frontend** (`.env`)
```
VITE_API_URL=http://localhost:3000
```

**Backend** (`server/.env`)
```
PORT=3000
CORS_ORIGIN=http://localhost:8080
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=5
GMAIL_USER=your@gmail.com
GMAIL_APP_PASSWORD=your_app_password
RECIPIENT_EMAIL=destination@example.com
```

## Features

- Multi-language support (English, Armenian, Russian)
- Contact form with email delivery via Gmail SMTP
- Rate limiting and input validation on the backend
- Scroll reveal animations and page transitions
- Responsive design
- SEO optimized (Open Graph, JSON-LD schema, sitemap)
