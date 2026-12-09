# Horizon Social Network

Horizon is a social-network integration project with separate web, mobile, backend, and infrastructure areas. The repository currently contains working starter applications for the web and mobile frontends, while the backend and orchestration files are ready for implementation.

## Project structure

```text
.
├── frontend-web/       React 19 web application built with Vite
├── frontend-mobile/    Expo / React Native application for Android, iOS, and web
├── backend/            Backend application directory
├── docker-compose.yml  Docker Compose configuration
├── .github/            Repository automation
└── README.md
```

## Technology overview

### Web application

- React 19
- Vite 8
- Tailwind CSS 4
- ESLint

### Mobile application

- Expo 58
- React Native 0.88
- Expo Router
- React 19
- TypeScript

### Backend

The backend is an Express API with MongoDB and Redis integrations.

- Express 5
- MongoDB with Mongoose
- Redis client
- CORS and JSON request support
- Health endpoint

## Prerequisites

- Node.js 24
- pnpm 12.28.0 (the version is pinned in each app's `package.json`)
- Docker, if you want to run a frontend in a container
- Android Studio, an iOS simulator, or Expo Go for native mobile development

## Docker Compose

Docker Compose is the primary way to run the complete project. It builds and starts the web frontend, mobile frontend, Express API, MongoDB, and Redis:

```bash
docker compose up --build
```

- Web: `http://localhost:5173`
- Mobile/Expo: `http://localhost:8081`
- API: `http://localhost:3000`
- Health: `http://localhost:3000/api/health`
- MongoDB: `mongodb://localhost:27017/horizon`
- Redis: `redis://localhost:6379`

Follow service status and startup logs:

```bash
docker compose ps
docker compose logs -f
```

Stop the stack and keep persistent database data:

```bash
docker compose down
```

To remove containers and persistent MongoDB/Redis volumes:

```bash
docker compose down --volumes
```

## Individual Docker services

Build or restart a specific service:

```bash
docker compose build backend
docker compose up -d backend
docker compose restart frontend-web
docker compose logs -f backend
```

## Development status

- [x] Web frontend scaffold
- [x] Mobile frontend scaffold
- [x] Backend service scaffold
- [x] MongoDB integration
- [x] Redis integration
- [ ] Domain API implementation
- [ ] Database models
- [ ] Authentication
- [x] Docker Compose orchestration
- [ ] CI/CD configuration

## Contributing

1. Create a feature branch.
2. Make focused changes.
3. Run the relevant lint/build commands.
4. Open a pull request with a clear description of the changes and testing performed.
