# Development Guide

## Prerequisites

- Node.js 16.0 or higher
- npm 7.0 or higher
- Docker & Docker Compose (optional)

## Local Development Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kaleapaula3-netizen/joke-generator.git
cd joke-generator
```

### 2. Option A: Using Docker Compose (Recommended)

```bash
docker-compose up -d
```

This will start:
- Backend API on http://localhost:5000
- Frontend on http://localhost:3000

### 2. Option B: Manual Setup

#### Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend will run on `http://localhost:5000`

#### Frontend Setup (in another terminal)

```bash
cd frontend
npm install
npm start
```

Frontend will run on `http://localhost:3000`

## Project Structure

```
joke-generator/
├── backend/
│   ├── server.js          # Express server
│   ├── package.json       # Dependencies
│   ├── .env.example       # Environment template
│   └── Dockerfile         # Container setup
├── frontend/
│   ├── src/
│   │   ├── App.js        # Main component
│   │   ├── App.css       # Styling
│   │   ├── index.js      # Entry point
│   │   └── index.css     # Global styles
│   ├── public/
│   ├── package.json      # Dependencies
│   ├── Dockerfile        # Container setup
│   └── nginx.conf        # Web server config
├── docs/
│   ├── API.md           # API documentation
│   └── DEVELOPMENT.md   # This file
├── docker-compose.yml
├── README.md
└── LICENSE
```

## Available Scripts

### Backend

```bash
# Start development server with hot reload
npm run dev

# Start production server
npm start

# Run tests
npm test

# Run linter
npm run lint
```

### Frontend

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## Environment Variables

### Backend (.env)

```
PORT=5000
NODE_ENV=development
JOKE_API_URL=https://v2.jokeapi.dev
OFFICIAL_JOKE_API_URL=https://official-joke-api.appspot.com
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env.local)

```
REACT_APP_API_URL=http://localhost:5000
```

## API Endpoints

### Getting Started

```bash
# Get a random joke
curl http://localhost:5000/api/jokes/random

# Get joke by category
curl http://localhost:5000/api/jokes/category/programming

# Get multiple jokes
curl http://localhost:5000/api/jokes/batch/5

# Get all categories
curl http://localhost:5000/api/categories

# Health check
curl http://localhost:5000/api/health
```

For detailed API documentation, see [docs/API.md](./API.md)

## Features to Implement

### Backend
- [ ] Add database (MongoDB/PostgreSQL) for favorites
- [ ] User authentication
- [ ] Save/retrieve user favorites
- [ ] Joke rating system
- [ ] Search functionality
- [ ] Add more joke sources/APIs
- [ ] Caching mechanism
- [ ] Rate limiting

### Frontend
- [ ] User authentication UI
- [ ] Favorites management
- [ ] Dark mode toggle
- [ ] Category filtering
- [ ] Search jokes
- [ ] Share on social media
- [ ] Mobile-responsive design
- [ ] PWA support

## Code Standards

### Backend (Node.js/Express)

**File Naming:**
- Controllers: `jokesController.js`
- Routes: `jokesRoutes.js`
- Middleware: `authMiddleware.js`

**Code Style:**
- Use ES6+ syntax
- 2-space indentation
- Use `const` by default, `let` when needed
- Add JSDoc comments

### Frontend (React)

**File Naming:**
- Components: `JokeCard.js`
- Hooks: `useJokes.js`
- Services: `jokeService.js`

**Code Style:**
- Functional components with hooks
- 2-space indentation
- PropTypes for type checking
- Meaningful variable names

## Testing

### Backend Tests

```bash
cd backend
npm test
```

Example test file (`server.test.js`):

```javascript
const axios = require('axios');

describe('Joke API', () => {
  test('should return a random joke', async () => {
    const response = await axios.get('http://localhost:5000/api/jokes/random');
    expect(response.data.success).toBe(true);
    expect(response.data.data).toBeDefined();
  });
});
```

### Frontend Tests

```bash
cd frontend
npm test
```

## Debugging

### Backend

```bash
# Run with debug logging
DEBUG=* npm run dev
```

### Frontend

- Open Chrome DevTools (F12)
- Use React DevTools extension
- Check Network tab for API calls

## Git Workflow

### Branch Naming

- Feature: `feature/add-categories`
- Bug fix: `bugfix/fix-typo`
- Documentation: `docs/api-guide`

### Commit Messages

```
[TYPE] Short description

Detailed explanation if needed.

Fixes #123
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`

## Troubleshooting

### Port Already in Use

```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Node Modules Issues

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### API Connection Issues

1. Check that backend is running: `curl http://localhost:5000/api/health`
2. Check CORS configuration
3. Verify API URLs in `.env` files

## Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [Material-UI Documentation](https://mui.com/)
- [JokeAPI Documentation](https://jokeapi.dev/)
- [Axios Documentation](https://axios-http.com/)

## Need Help?

Check the [README.md](../README.md) or open an issue on GitHub!
