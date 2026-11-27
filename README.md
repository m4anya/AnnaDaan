# AnnaDaan: The Gift of Food

AnnaDaan is a surplus food donation and redistribution web platform built for the Open Source Technologies (BIT203) course at Indira Gandhi Delhi Technical University for Women (IT Section 1). It connects restaurants, caterers, hotels, bakeries, hostel messes, and households with verified NGOs, shelters, orphanages, and community kitchens across Delhi NCR so excess meals reach people before spoiling.

## Team Members
* Maanya Upmanyu Bajpai (06501032025)
* Anushka Singh Jaat (02001032025)


## Core Features

* Role based authentication with JWT and bcrypt password hashing (Donor, Receiver, and Admin)
* Surplus food posting with photo upload via Multer, servings count, dietary label, and pickup deadline
* Database backed search and filtering by city, area, food type, diet, minimum servings, time remaining, and verified donors
* Atomic claim locking using Prisma database transactions and a unique constraint on donation_id
* Automatic expiry checks whenever donations, claims, or platform statistics are queried
* Donor dashboard, Receiver claims tracker with contact reveal, and Admin verification and moderation panels
* Pre loaded Delhi NCR seed data with sample food photos

## Technology Stack

* Frontend: React (Vite), React Router, Tailwind CSS (JavaScript)
* Backend: Node.js, Express
* Database: PostgreSQL with Docker Compose
* ORM: Prisma
* Authentication: JSON Web Tokens (JWT) and bcryptjs
* File Uploads: Multer
* License: MIT

## Quick Setup

See `SETUP_GUIDE.md` for a complete step by step beginner guide covering Docker, PostgreSQL, Prisma migrations, seeding, and starting both servers.

## Demo Accounts (After Seeding)

* Admin: `admin@annadaan.org` / `Admin@123`
* Donor: `donor@annadaan.org` / `Demo@123`
* Receiver: `receiver@annadaan.org` / `Demo@123`

## License

This project is licensed under the MIT License. See `LICENSE` for details.
