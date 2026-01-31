# Code Snippet Saver

A cross-platform desktop application for saving and managing code snippets. Built with Flutter (frontend) and Node.js/Express (backend), with MongoDB for data storage.

## Features

- **User Authentication** - Sign up and sign in with email/password
- **Code Snippets** - Create, read, update, and delete code snippets
- **Organized Storage** - Snippets organized by file name and type
- **Cross-Platform** - Runs on Windows, macOS, Linux, and Web

## Tech Stack

- **Frontend**: Flutter, Dart
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT, bcrypt

## Project Structure

```
Code-Snippet-Saver/
├── app/                 # Flutter desktop application
│   └── lib/
│       ├── components/  # Reusable UI components
│       ├── pages/       # App screens
│       ├── services/    # API & auth services
│       └── utils/       # Routes, constants
├── backend/             # Node.js REST API
│   ├── db/              # Database connection
│   ├── methods/         # Route handlers
│   ├── models/          # Mongoose schemas
│   └── routes/          # API routes
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14+)
- [Flutter](https://flutter.dev/docs/get-started/install)
- [MongoDB](https://www.mongodb.com/) (local or Atlas)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the backend directory:
   ```env
   DB_URL=your_mongodb_connection_string
   PORT=5000
   JWT_SECRET=your_secure_jwt_secret
   JWT_EXPIRE=24h
   ```

4. Start the server:
   ```bash
   npm run dev    # Development (with nodemon)
   npm start      # Production
   ```

### Flutter App Setup

1. Navigate to the app directory:
   ```bash
   cd app
   ```

2. Install dependencies:
   ```bash
   flutter pub get
   ```

3. Update the API base URL in `lib/utils/http.routes.dart` if your backend runs on a different host/port.

4. Run the app:
   ```bash
   flutter run -d windows   # Windows
   flutter run -d macos     # macOS
   flutter run -d linux     # Linux
   flutter run -d chrome     # Web
   ```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/signup` | Register new user |
| POST | `/signin` | User login |
| PUT | `/update-user-data/:id` | Update user profile |
| DELETE | `/delete-user` | Delete user account |
| POST | `/create-snippet` | Create code snippet |
| GET | `/get-user-snippets` | Get user's snippets |
| PUT | `/update-snippets/:id` | Update snippet |
| DELETE | `/delete-snippets` | Delete snippet |

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

- **Email**: [leomarksio386@gmail.com](mailto:leomarksio386@gmail.com)
- **GitHub**: [@leomark-sio](https://github.com/leomark-sio)

---

**Repository**: [https://github.com/leomark-sio/Code-Snippet-Saver](https://github.com/leomark-sio/Code-Snippet-Saver)
