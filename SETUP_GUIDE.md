# AnnaDaan Local Setup and Run Guide

This guide walks you through running AnnaDaan: The Gift of Food on your laptop from scratch. Every command is written in order so you can copy and paste each step.

## Step 1: Install Required Free Software

Before starting, install these two free tools if you do not already have them:

1. Node.js (LTS version 18 or 20) from https://nodejs.org
2. Docker Desktop from https://www.docker.com/products/docker-desktop

After installing both, open Docker Desktop and wait until it says Docker Engine is running.

## Step 2: Unzip the Project Folder

1. Extract `AnnaDaan_Platform.zip` to an easy location such as your Desktop or Documents folder.
2. Open Visual Studio Code (or your computer terminal) and open the extracted `annadaan` folder.
3. Verify that inside the `annadaan` folder you can see `docker-compose.yaml`, `server`, and `client`.

## Step 3: Start the PostgreSQL Database

Open a terminal inside the main `annadaan` folder and run:

```bash
docker compose up -d
```

Wait about 5 seconds for PostgreSQL to initialize. You can confirm it is running with:

```bash
docker ps
```

You should see a container named `annadaan_postgres` with status `Up`.

## Step 4: Configure the Backend Environment File

1. Move into the `server` folder:

```bash
cd server
```

2. Copy `.env.example` to `.env`:

On Windows PowerShell:
```powershell
Copy-Item .env.example .env
```

On Mac or Linux:
```bash
cp .env.example .env
```

The default values inside `.env` already match `docker-compose.yaml`, so you do not need to edit anything to run locally.

## Step 5: Install Backend Packages, Create Tables, and Seed Demo Data

Still inside the `server` folder, run these four commands one by one:

```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run seed
```

When `npm run seed` finishes, you will see:
`AnnaDaan database seeded successfully with Delhi NCR demo data.`

## Step 6: Start the Backend Server

Still inside the `server` folder, run:

```bash
npm run dev
```

You should see:
`AnnaDaan API server running on port 5000`

Leave this terminal window open so the backend stays running.

## Step 7: Set Up and Start the Frontend Website

Open a **second** terminal window in the main `annadaan` folder and run these commands one by one:

```bash
cd client
```

Copy `.env.example` to `.env`:

On Windows PowerShell:
```powershell
Copy-Item .env.example .env
```

On Mac or Linux:
```bash
cp .env.example .env
```

Now install frontend packages and start the website:

```bash
npm install
npm run dev
```

You will see a local link such as `http://localhost:5173`. Open that URL in your browser.

## Step 8: Log In With Demo Accounts

Use these seeded accounts to test all three roles during your demo:

* Donor account: `donor@annadaan.org` | Password: `Demo@123`
* Receiver account: `receiver@annadaan.org` | Password: `Demo@123`
* Admin account: `admin@annadaan.org` | Password: `Admin@123`

## Stopping the Project

1. Press `Ctrl + C` in both terminal windows to stop the frontend and backend servers.
2. To stop the PostgreSQL database container, run `docker compose down` in the main `annadaan` folder.
