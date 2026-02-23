# User Management Backend API

A secure Node.js backend API for user authentication and management.  
This project provides a complete backend system with JWT authentication, password reset, profile management, avatar uploads, and user CRUD operations.

---

## 🚀 Features

- User registration & login (JWT authentication)
- Password hashing with bcrypt
- User profile management
- Avatar upload support
- Forgot & reset password via email
- Pagination and search for users
- Secure environment configuration
- RESTful API structure

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MongoDB & Mongoose
- JWT Authentication
- Bcrypt
- Multer (file uploads)
- Nodemailer (email service)

---

## 📦 Installation

Clone the repository:

```bash
git clone <your-repo-url>
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

EMAIL_HOST=your_email_host
EMAIL_PORT=your_email_port
EMAIL_USER=your_email_user
EMAIL_PASS=your_email_password
```

---

## ▶️ Running the Server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

---

## 📚 API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|---------|-------------|
| POST | /api/v1/auth/register | Register user |
| POST | /api/v1/auth/login | Login user |
| POST | /api/v1/auth/logout | Logout user |
| POST | /api/v1/auth/forgot-password | Request password reset |
| POST | /api/v1/auth/reset-password/:token | Reset password |

### User Management

| Method | Endpoint | Description |
|--------|---------|-------------|
| GET | /api/v1/users/profile | Get user profile |
| PUT | /api/v1/users/update | Update user |
| DELETE | /api/v1/users/delete | Delete user |
| GET | /api/v1/users | Get all users (pagination + search) |
| POST | /api/v1/users/avatar | Upload avatar |

---

## 📂 Project Structure

```
project-root/
│
├── controllers/
├── models/
├── routes/
├── middleware/
├── utils/
├── uploads/
├── .env
├── .gitignore
├── package.json
└── server.js
```

---

## 🔒 Security Notes

- Passwords are hashed before storage
- JWT is used for authentication
- Sensitive data is stored in environment variables
- Password reset tokens expire automatically

---

## 🤝 Contributing

Contributions are welcome. Feel free to fork the repo and submit pull requests.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Developed by **Rizwan Ullah**
