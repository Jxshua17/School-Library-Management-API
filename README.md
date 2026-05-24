<h2>School Library Management API</h2>

A RESTful API for managing a school library system built with Node.js, Express.js and MongoDB.

## Tech Stack
- Node.js
- Express.js
- MongoDB (Mongoose)

## Setup Steps

1. Clone the repository: \
`git clone https://github.com/Jxshua17/School-Library-Management-API` 

2. Install dependencies: \
`npm install`

3. Create a `.env` file in the root folder and add: \
`PORT=8080` \
`MONGO_URI=your_mongodb_connection_string`
4. Run the server: \
`npm run dev`

## API Documentation

### Authors
- POST /authors &rarr; Create author
- GET /authors &rarr; Get all authors
- GET /authors/:id &rarr; Get single author
- PUT /authors/:id &rarr; Update author
- DELETE /authors/:id &rarr; Delete author

### Books
- POST /books &rarr; Create book
- GET /books &rarr; Get all books
- GET /books/:id &rarr; Get single book
- PUT /books/:id &rarr; Update book
- DELETE /books/:id &rarr; Delete book
- POST /books/:id/borrow &rarr; Borrow book
- POST /books/:id/return &rarr; Return book

### Students
- POST /students &rarr; Create student
- GET /students &rarr; Get all students
- GET /students/:id &rarr; Get single student

### Attendants
- POST /attendants &rarr; Create attendant
- GET /attendants &rarr; Get all attendants
