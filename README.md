# User Management System API

## 📌 Overview
This is a RESTful User Management System built using Node.js, Express.js, and MongoDB.  
The project follows a clean layered architecture using MVC + Service + Repository pattern.

## 🚀 Features
- User Registration
- User Login with JWT Authentication
- Password hashing using bcrypt
- Input validation middleware
- Email service using Nodemailer
- MongoDB integration using Mongoose ODM
- Proper error handling
- Clean separation of concerns

## 🏗 Architecture

The project follows structured layering:

- Routes → Define API endpoints
- Controllers → Handle HTTP requests & responses
- Services → Business logic implementation
- Repository → Database interaction layer
- Schema → Mongoose models definition
- Validation → Request validation logic
- Config → Environment configuration setup
- Index.js → Application entry point

## 📂 Project Structures 
## 🛠 Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcrypt
- Nodemailer

## ⚙ Installation & Setup

1. Clone the repository
2. Install dependencies:
   npm install
3. Create a `.env` file and add the following variables:

   PORT=3000 
   MONGO_URI=your_mongodb_connection_string  
   JWT_SECRET=your_secret_key  

4. Start the server:
   npm run start

## 📬 Sample API Endpoints

POST /api/auth/register  
POST /api/auth/login  
GET /api/users  

## 👨‍💻 Author
Harsh Tripathi
