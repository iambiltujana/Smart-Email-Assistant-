# AI Email Assistant

An AI-powered email assistant that generates professional emails and smart replies in seconds using Google's Gemini API. Available as a full-stack web application and as a Chrome extension that integrates directly into Gmail.

## Features

- **Email Generator** — create a professional email from a purpose, tone, and word limit
- **Reply Generator** — generate intelligent, context-aware replies to any email
- **Scheduled Sending** — schedule generated emails/replies to be sent automatically at a future time via Gmail SMTP
- **Email History** — every generated email and reply is saved and viewable, with copy and delete actions
- **Chrome Extension** — a "Generate Reply" button and tone selector injected directly into Gmail's compose toolbar
- **Light/Dark Mode** — theme toggle across the whole app

## Tech Stack

**Frontend**
- React (Vite)
- Material UI (MUI)
- React Router
- Axios

**Backend**
- Spring Boot
- Spring Web / WebClient
- Spring Data JPA
- MySQL
- Spring Mail (JavaMailSender) + Gmail SMTP
- Spring `@Scheduled` tasks

**AI**
- Google Gemini API (`gemini-2.5-flash`)

**Browser Extension**
- Chrome Extension (Manifest V3)
- Vanilla JavaScript, `MutationObserver`, Content Scripts

## Project Structure

```
email-assistant/
├── backend/                     # Spring Boot application
│   └── src/main/java/com/email/writer/
│       ├── EmailWriterSbApplication.java
│       ├── EmailGeneratorController.java
│       ├── EmailGeneratorService.java
│       ├── EmailSchedulerService.java
│       ├── EmailRequest.java
│       ├── EmailComposeRequest.java
│       ├── ScheduledEmailRequest.java
│       ├── EmailHistory.java
│       ├── EmailHistoryRepository.java
│       ├── ScheduledEmail.java
│       └── ScheduledEmailRepository.java
│
├── frontend/                    # React application
│   └── src/
│       ├── pages/
│       │   ├── home.jsx
│       │   ├── EmailGenerator.jsx
│       │   ├── ReplyGenerator.jsx
│       │   └── History.jsx
│       ├── components/
│       │   └── Navbar.jsx
│       ├── theme.js
│       └── App.jsx
│
└── extension/                   # Chrome extension
    ├── manifest.json
    ├── content.js
    └── content.css
```

## Getting Started

### Prerequisites

- Java 21+
- Node.js 18+
- MySQL 8.x (or newer)
- A Google Gemini API key
- A Gmail account with an App Password (for scheduled sending)

### 1. Backend Setup

Create the database:

```sql
CREATE DATABASE email_assistant;
```

Set the following environment variables:

| Variable | Description |
|---|---|
| `GEMINI_API_URL` | Gemini API base URL |
| `GEMINI_API_KEY` | Your Gemini API key |
| `DB_USERNAME` | MySQL username |
| `DB_PASSWORD` | MySQL password |
| `GMAIL_USERNAME` | Your Gmail address (for sending scheduled emails) |
| `GMAIL_APP_PASSWORD` | 16-character Gmail App Password |

`src/main/resources/application.properties`:

```properties
spring.application.name=email-writer-sb

gemini.api.url=${GEMINI_API_URL}
gemini.api.key=${GEMINI_API_KEY}

spring.datasource.url=jdbc:mysql://localhost:3306/email_assistant?createDatabaseIfNotExist=true
spring.datasource.username=${DB_USERNAME}
spring.datasource.password=${DB_PASSWORD}
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=${GMAIL_USERNAME}
spring.mail.password=${GMAIL_APP_PASSWORD}
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true
```

Run the backend:

```bash
cd backend
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`.

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### 3. Chrome Extension Setup

1. Open Chrome and go to `chrome://extensions`
2. Enable **Developer mode** (top right)
3. Click **Load unpacked** and select the `extension/` folder
4. Open Gmail — an "AI Reply" button and tone selector will appear in the reply toolbar

> The extension calls the backend at `http://localhost:8080`, so the Spring Boot server must be running for it to work.

## API Reference

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/email/generate` | Generate a reply to an existing email |
| `POST` | `/api/email/generate-email` | Compose a new email from a purpose |
| `GET` | `/api/email/history` | Get all saved email/reply history |
| `DELETE` | `/api/email/history/{id}` | Delete a history entry |
| `POST` | `/api/email/schedule` | Schedule an email to be sent later |
| `GET` | `/api/email/scheduled` | Get all scheduled emails |

### Example: Generate an email

```bash
curl -X POST http://localhost:8080/api/email/generate-email \
  -H "Content-Type: application/json" \
  -d '{"purpose":"Ask for a day off next Friday","wordLimit":"100","tone":"professional"}'
```

### Example: Schedule an email

```bash
curl -X POST http://localhost:8080/api/email/schedule \
  -H "Content-Type: application/json" \
  -d '{"recipientEmail":"someone@example.com","subject":"Meeting Update","content":"...","scheduledTime":"2026-08-10T09:30"}'
```

## How Scheduled Sending Works

Scheduled emails are stored in the `scheduled_email` table with a `PENDING` status. A Spring `@Scheduled` task polls the database once per minute for entries whose scheduled time has passed, sends them via Gmail SMTP, and updates their status to `SENT` or `FAILED`.

## Notes

- User authentication is not currently implemented — this is a single-user setup. All history and scheduled emails are shared across anyone using the app.
- Scheduled send times are accurate to within ~1 minute due to the polling interval.

## License

This project is for personal/portfolio use.
