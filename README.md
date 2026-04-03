# Aupy — Dental Clinic Web Application

Full-stack web application for dental clinic management, including patient records, appointment scheduling, medical documents, and staff management. Built with Node.js and Docker.

## Features

- Patient and staff management (CRUD)
- Medical records and informed consents
- File/document uploads per patient
- Role-based authentication (admin, hygienist)
- Contact form with email notifications
- n8n workflow automation integration
- phpMyAdmin panel for database management

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Node.js, Express.js 5 |
| Database | MySQL 8.0 |
| Auth | Express-session, bcrypt |
| Email | Nodemailer (Gmail SMTP) |
| Automation | n8n |
| Container | Docker, Docker Compose |
| Frontend | HTML5, CSS3, Vanilla JS (SPA) |

## Requirements

- Docker & Docker Compose
- Git

## Setup & Run

1. **Clone the repository**
   ```bash
   git clone https://github.com/Javier-roman/aupy-dental-clinic.git
   cd aupy-dental-clinic
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your credentials
   ```

3. **Start all services**
   ```bash
   docker compose up -d
   ```

4. **Access the application**
   - App: http://localhost:3000
   - phpMyAdmin: http://localhost:8080
   - n8n: http://localhost:5678

## Project Structure

```
├── backend/          # Node.js Express API + static frontend
│   ├── index.js      # Main server file
│   ├── public/       # SPA (HTML, CSS, JS)
│   └── Dockerfile
├── n8n/              # Workflow automation data
├── docker-compose.yml
└── .env.example      # Environment variables template
```

## Environment Variables

Copy `.env.example` to `.env` and fill in the values:

| Variable | Description |
|----------|-------------|
| `MYSQL_ROOT_PASSWORD` | MySQL root password |
| `POSTGRES_PASSWORD` | PostgreSQL password (n8n) |
| `N8N_ENCRYPTION_KEY` | 32-char encryption key for n8n |
| `N8N_BASIC_AUTH_PASSWORD` | n8n admin password |
| `SMTP_USER` | Gmail address for notifications |
| `SMTP_PASS` | Gmail App Password |
| `SESSION_SECRET` | Random string for session signing |

## License

MIT
