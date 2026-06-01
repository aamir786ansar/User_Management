# User Management System

A simple User Management System built using **Node.js**, **Express.js**, **EJS**, and **MySQL**. This application demonstrates CRUD (Create, Read, Update, Delete) operations with a MySQL database.

## Features

* View all users
* Add new users
* Edit existing users
* Delete users
* Generate unique user IDs using UUID
* MySQL database integration
* EJS templating engine for dynamic pages

## Tech Stack

* Node.js
* Express.js
* MySQL
* EJS
* UUID
* Method Override

## Project Structure

```
project/
│
├── views/
│   ├── showuser.ejs
│   ├── edit.ejs
│   └── new.ejs
│
├── node_modules/
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation

1. Clone the repository

```bash
git clone https://github.com/aamir786ansar/User_Management.git
```

2. Navigate to the project directory

```bash
cd User_Management
```

3. Install dependencies

```bash
npm install
```

4. Configure MySQL database and create the required table.

5. Start the application

```bash
node index.js
```

or

```bash
nodemon index.js
```

## Database Schema

```sql
CREATE TABLE user (
    id VARCHAR(36) PRIMARY KEY,
    username VARCHAR(50),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255)
);
```

## Routes

| Method | Route          | Description        |
| ------ | -------------- | ------------------ |
| GET    | /user          | View all users     |
| GET    | /user/new      | Show add user form |
| POST   | /user          | Add a new user     |
| GET    | /user/:id/edit | Show edit form     |
| PATCH  | /user/:id      | Update user        |
| DELETE | /user/:id      | Delete user        |

## Author

Aamir Ansari

## License

This project is created for learning and educational purposes.
