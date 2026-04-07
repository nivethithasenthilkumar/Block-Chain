Digital Work ID Platform

The Digital Work ID Platform is a full-stack web application designed to provide workers with a verifiable and portable work identity. It enables individuals to maintain a digital record of their employment history, skills, and performance ratings through a unique Decentralized Identifier (DID).

The system allows employers to issue verified work records, which are then aggregated into a worker’s digital profile. This creates a trusted and transparent ecosystem where credentials can be easily shared and verified.
![WhatsApp Image 2026-04-07 at 4 17 44 PM (1)](https://github.com/user-attachments/assets/ca2b09ab-c180-418d-ba58-a41da757ae62)

Objectives

The primary objectives of this platform are:

To create a portable work identity for workers
To enable trusted verification of employment records
To provide employers with a reliable method to assess workers
To reduce dependency on paper-based or unverifiable credentials
System Architecture

The application follows a three-tier architecture consisting of frontend, backend, and database layers.

+----------------------+
|      Frontend        |
|  (React + Vite)      |
+----------+-----------+
           |
           | HTTP API Calls
           |
+----------v-----------+
|       Backend        |
|  (Node.js + Express) |
+----------+-----------+
           |
           | SQL Queries
           |
+----------v-----------+
|      Database        |
|       SQLite         |
+----------------------+
![WhatsApp Image 2026-04-07 at 4 17 44 PM](https://github.com/user-attachments/assets/c5ab3eb3-6fe8-4ca3-9ecb-10dbabe969d0)

Technology Stack
Backend
Node.js runtime environment
Express.js framework for API development
SQLite database for persistent storage
Frontend
React for UI development
Vite for fast build and development
Vanilla CSS for styling
![WhatsApp Image 2026-04-07 at 4 17 43 PM (1)](https://github.com/user-attachments/assets/0730adbc-9767-4a83-bd17-3b71f5520166)

Features
Worker Module
Registration using phone number and Aadhaar (mock implementation)
Generation of a unique DID
Access to a digital work passport containing:
![WhatsApp Image 2026-04-07 at 4 17 42 PM](https://github.com/user-attachments/assets/ed6039e4-6104-4492-9cc9-4b4a7a91ce86)

Work history
Ratings
Experience summary
Employer Module
Interface to issue work records
Ability to assign role, duration, and rating to workers
Verification Module
Public API for verifying worker identity
Support for QR-based verification
API Endpoints
Register Worker
![WhatsApp Image 2026-04-07 at 4 17 40 PM (1)](https://github.com/user-attachments/assets/d8baee40-ee98-45e8-a3f1-4b1b698d5205)

Endpoint:
POST /api/register

Description:
Registers a new worker and generates a DID.

Add Work Record

Endpoint:
POST /api/work-records

Description:
Allows an employer to add a work record for a worker.

Get Worker Profile

Endpoint:
GET /api/worker/:did

Description:
Retrieves worker details including work history and aggregated ratings.

Verify Worker

Endpoint:
GET /api/verify/:did

Description:
Provides verification details for a worker.

Project Structure
digital-work-id/
|
+-- backend/
|   +-- server.js
|   +-- db.js
|   +-- routes/
|   +-- database.sqlite
|
+-- frontend/
|   +-- src/
|   +-- public/
|   +-- index.html
|
+-- package.json
+-- README.md
Setup Instructions
Step 1: Clone the Repository

git clone <repository-url>
cd digital-work-id

Step 2: Install Dependencies

Backend:
cd backend
npm install

Frontend:
cd frontend
npm install

Step 3: Run the Application

Start Backend:
cd backend
node server.js

Start Frontend:
cd frontend
npm run dev

Default Configuration
Backend runs on port 3001
Frontend runs on port 5173
Database Schema
Users Table
id (integer, primary key)
phone (text)
aadhaar (text)
did (text)
Work Records Table
id (integer, primary key)
did (text)
role (text)
duration (text)
rating (real)
Future Enhancements
Integration with blockchain for DID verification
Real Aadhaar authentication
QR code generation for worker profiles
Employer authentication and authorization
Multi-language support
Mobile application support
Conclusion

The Digital Work ID Platform provides a foundation for building a trusted digital identity system for workers. It enables transparency, portability, and verification of work credentials, which can significantly improve hiring efficiency and worker mobility.
