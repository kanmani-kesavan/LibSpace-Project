# LibSpace API

A robust backend for library operations built with Node.js, Express.js, and MongoDB.

## Features
- **User Authentication**: Register, Login, Logout (with token blacklisting), and Delete Account.
- **Book Management**: CRUD operations for books (Add, Read, Update, Delete).
- **Secure Access**: Protected routes using JWT (JSON Web Tokens).
- **Data Relationships**: One-to-Many relationship between Users and Books.

## Folder Structure
```
MY-LIBSPACE-MAIN/
│
├── Config/
│   └── db.js
│
├── controller/
│   ├── authController.js
│   └── bookController.js
│
├── middlewares/
│   └── verify_token.js
│
├── models/
│   ├── blackListerToken.js
│   ├── book.model.js
│   └── user.model.js
│
├── routes/
│   ├── book.route.js
│   └── user.route.js
│
├── .env
├── .gitignore
├── index.js
├── package.json
└── README.md
```

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Update the `.env` file with your configuration:
   ```
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/libspace
   JWT_SECRET=your_secret_key
   ```

3. **Start the Server**:
   ```bash
   # Development mode (with nodemon)
   npm run dev

   # Production mode
   npm start
   ```

## API Endpoints

### Auth Routes (`/api/auth`)
- `POST /register`: Register a new user.
- `POST /login`: Login and receive a JWT.
- `POST /logout`: Logout and blacklist the current token (Requires Auth).
- `DELETE /delete`: Delete the user account (Requires Auth).

### Book Routes (`/api/book`)
- `POST /add`: Add a new book (Requires Auth).
- `GET /`: Get all books for the logged-in user (Requires Auth).
- `GET /:id`: Get a specific book by ID (Requires Auth).
- `PUT /:id`: Update book details (Requires Auth).
- `DELETE /:id`: Delete a book (Requires Auth).

## Security
- Passwords are hashed using `bcryptjs`.
- All private routes are protected by a `verify_token` middleware.
- Logout functionality includes a blacklist mechanism to prevent reuse of old tokens.
