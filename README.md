# http-api-task-manager

![App Screenshot](docs/screenshot.png)

A simple fullstack task manager built with Node.js, Express, PostgreSQL, React, and TypeScript.

## Prerequisites (Windows)

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (running)
- [Git](https://git-scm.com/)

## Getting Started

1. Clone the repository and enter the project folder:

```powershell
git clone https://github.com/ruipachecoo/http-api-task-manager.git
cd http-api-task-manager
```

2. Install dependencies:

```powershell
npm install
```

3. Create a `.env` file in the root directory based on `.env.example`:

```powershell
Copy-Item .env.example .env
```

4. Start the PostgreSQL database container:

```powershell
npm run db:up
```

5. Start the development servers (API + Frontend):

```powershell
npm run dev
```

6. Open your browser at:

```text
http://localhost:5173
```

## Available Scripts

- `npm run dev` — Starts both the Express API (`localhost:3000`) and Vite frontend (`localhost:5173`)
- `npm run build` — Compiles TypeScript and builds the frontend
- `npm run start` — Runs the compiled production server
- `npm run db:up` — Starts the PostgreSQL Docker container
- `npm run db:down` — Stops and removes the PostgreSQL Docker container
