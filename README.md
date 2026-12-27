# Better Bohol

<img width="2172" height="724" alt="logo-transparent" src="https://github.com/user-attachments/assets/ce454582-6e77-478c-98a4-8633ee5316dd" />

Building a more connected, transparent, and digitally empowered Bohol.

Better Bohol is a civic technology initiative focused on advancing digital transformation, improving access to public information and services, and strengthening citizen participation across the Province of Bohol.

The project aims to build an integrated, accessible, and community-centered digital ecosystem that connects citizens with relevant government information, public services, community resources, and opportunities for civic engagement.

Our goal is to make public information easier to access, encourage transparency and accountability, and develop open, reusable, and sustainable technology that can serve communities.

Project Goals

Accessible Public Information — Make government information and public resources easier for citizens to find and understand.

Digital Government Services — Support better access to public services through practical digital tools.

Transparency and Accountability — Promote openness and improve how citizens access information about public institutions.

Citizen Participation — Create opportunities for communities to engage, participate, and contribute.

Open and Sustainable Technology — Build maintainable, reusable, and community-centered digital infrastructure.

Technology Stack

Better Bohol is built using modern web technologies designed for maintainability, performance, and scalability.

Technology

Purpose

React

Frontend user interface

Vite

Development server and build tooling

Express

Backend API

PostgreSQL

Relational database

Vercel

Hosting and deployment

Node.js 24

JavaScript runtime

Getting Started

Follow these instructions to run Better Bohol locally.

Prerequisites

Node.js 24

npm

Git

Installation

Clone the repository:

```bash
git clone https://github.com/renjiexpongcol/better-bohol.git
cd better-bohol
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

Note: The application can run without a database connection. Database-dependent news functionality will remain unavailable until a database is configured.

Database Configuration

Better Bohol uses PostgreSQL for persistent data storage.

1. Configure environment variables

Copy the example environment file:

```bash
cp .env.example .env
```

Configure the required database connection:

```env
DATABASE_URL=your_postgresql_connection_string
DATABASE_SSL_CA=your_database_ssl_certificate
```

For Supabase, provide its certificate through DATABASE_SSL_CA when required by your connection configuration.

Keep credentials and certificates private. Never commit your actual .env file to the repository.

2. Run database migrations

Apply pending database migrations:

```bash
npm run db:migrate
```

3. Managing database changes

Database migrations are stored in database/migrations.

When introducing a database change:

Create a new, sequentially numbered migration file.

Define the required schema changes.

Run the migration command.

Verify the changes before deploying.

Important: Never modify a migration that has already been applied. Create a new migration to introduce subsequent changes.

Publishing News

There is currently no administrative interface for managing articles. Articles are added directly to the database.

An article becomes publicly available when its published_at timestamp is set to a date and time that has already passed.

Project Structure

The repository is organized to keep the frontend, backend, shared components, and database logic maintainable.

Directory / File

Description

src/site.js

Site configuration, branding, contact information, and navigation

src/data/services.js

Service data currently used by the application

src/pages/

Individual application pages

src/components/

Reusable interface components

src/index.css

Global styles, colors, and design system

server/app.js

Express application and API routes

server/database.js

Database connection and configuration

database/migrations/

Sequential database migration files

Adding a New Page

To introduce a new page:

Create the page component inside src/pages/.

Register its route in src/App.jsx.

Add the corresponding navigation item in src/site.js, if it should appear in the main menu.

Use shared components whenever possible to maintain a consistent interface throughout the application.

Available Commands

Command

Description

npm install

Install project dependencies

npm run dev

Start the local development server

npm run build

Build the application for production

npm start

Run the built application

npm run lint

Check the code for potential issues

npm run db:migrate

Apply pending database migrations

Deployment

Better Bohol is configured for deployment on Vercel.

Deploying with Vercel

Import the Better Bohol repository into your Vercel account.

Configure the required environment variables.

Set DATABASE_URL to your PostgreSQL connection string.

Configure DATABASE_SSL_CA if required by your database provider.

Use your database provider's pooled connection string where appropriate.

Deploy the application.

Make sure production environment variables are configured separately from your local development environment.

Security and Production Readiness

Security, privacy, and responsible data management are important considerations for a civic technology platform.

Before introducing administrative or data-management functionality:

Implement secure authentication and authorization.

Restrict administrative operations to authorized users.

Validate and sanitize incoming data.

Protect database credentials and application secrets.

Use HTTPS for all production traffic.

Review API access controls and database permissions.

Establish appropriate data protection, backup, and recovery practices.

Clearly identify the organization or individuals responsible for operating the platform.

Administrative functionality should not be exposed without appropriate access controls.

Contributing

Better Bohol welcomes constructive collaboration from developers, designers, researchers, civic organizations, and individuals interested in using technology to improve public access and community participation.

When contributing:

Create a separate branch for your changes.

Keep changes focused and clearly documented.

Follow the existing project structure and coding conventions.

Run the available lint and build checks.

Submit a pull request with a clear explanation of your changes.

Please respect the project's commitment to transparency, privacy, accessibility, and responsible technology development.

Project Principles

Better Bohol is guided by the belief that technology should serve people and communities.

Technology is a tool. Our data is ours.

Transparency in service of accountability.

Growth by proliferation, not scale.

We believe digital infrastructure should empower communities, strengthen the relationship between citizens and public institutions, and remain accessible, maintainable, and useful over the long term.

Support the Project

Better Bohol is an independently developed civic technology initiative. Support helps advance its development, infrastructure, maintenance, and community engagement.

If you believe in building a more connected and digitally empowered Bohol, you can support the initiative through GitHub Sponsors.

License

See the repository's license file for applicable terms of use and distribution.

Better Bohol

Technology for a more informed, connected, and empowered Bohol.
