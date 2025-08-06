# 📖 Quran App

A modern, full-stack Quran application built with React, Node.js, and TypeScript. This application provides a comprehensive platform for reading, searching, and studying the Holy Quran with features like bookmarks, reading progress tracking, and user authentication.

## ✨ Features

### 🔐 Authentication & User Management
- User registration and login
- JWT-based authentication
- User profiles with customizable preferences
- Secure password hashing with bcrypt

### 📚 Quran Reading
- Complete Quran with all 114 surahs
- Arabic text with English translations
- Surah and ayah navigation
- Reading progress tracking
- Bookmark favorite verses

### 🔍 Search Functionality
- Search by keywords, surah names, or ayah content
- Real-time search results
- Highlighted search terms in results

### 🎨 User Experience
- Responsive design for all devices
- Dark/Light theme toggle
- Customizable font sizes
- Modern, intuitive interface
- Arabic font support

### 📊 User Statistics
- Reading progress tracking
- Bookmark management
- User activity statistics

## 🛠️ Tech Stack

### Frontend
- **React 19** - Modern React with hooks
- **TypeScript** - Type-safe development
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons
- **Axios** - HTTP client for API calls
- **Context API** - State management

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Type-safe development
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Development Tools
- **Concurrently** - Run multiple commands
- **Nodemon** - Development server
- **ts-node** - TypeScript execution

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/quran-app.git
   cd quran-app
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   
   Create `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/quran-app
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   ```

4. **Seed the database** (optional)
   ```bash
   npm run seed
   ```

5. **Start the development servers**
   ```bash
   npm run dev
   ```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📁 Project Structure

```
quran-app/
├── frontend/                 # React frontend application
│   ├── public/              # Static files
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── contexts/        # React contexts
│   │   ├── services/        # API services
│   │   └── ...
│   ├── package.json
│   └── tailwind.config.js
├── backend/                  # Node.js backend application
│   ├── src/
│   │   ├── models/          # Mongoose models
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Express middleware
│   │   └── ...
│   ├── scripts/             # Database seeding
│   └── package.json
├── package.json             # Root package.json
└── README.md
```

## 🔧 Available Scripts

### Root Level
- `npm run dev` - Start both frontend and backend in development mode
- `npm run install-all` - Install dependencies for all packages
- `npm run build` - Build the frontend for production
- `npm run seed` - Seed the database with sample data

### Frontend
- `npm start` - Start the React development server
- `npm run build` - Build for production
- `npm test` - Run tests

### Backend
- `npm run dev` - Start the development server with nodemon
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start the production server
- `npm run seed` - Seed the database

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Quran
- `GET /api/quran/surahs` - Get all surahs
- `GET /api/quran/surah/:number` - Get specific surah
- `GET /api/quran/ayah/:surahNumber/:ayahNumber` - Get specific ayah
- `GET /api/quran/search` - Search Quran
- `GET /api/quran/random` - Get random ayah

### User
- `PUT /api/user/preferences` - Update user preferences
- `GET /api/user/bookmarks` - Get user bookmarks
- `POST /api/user/bookmarks` - Add bookmark
- `DELETE /api/user/bookmarks/:surahNumber/:ayahNumber` - Remove bookmark
- `GET /api/user/progress` - Get reading progress
- `PUT /api/user/progress` - Update reading progress
- `GET /api/user/statistics` - Get user statistics

## 🎯 Testing the Application

### Navigation Testing
1. **Home Page** - Test all call-to-action buttons
2. **Surah List** - Test filtering and search
3. **Surah Detail** - Test navigation between surahs
4. **Search** - Test search functionality
5. **Authentication** - Test login/register flows
6. **User Features** - Test bookmarks and profile

### Button Testing Checklist
- ✅ Logo/Home navigation
- ✅ Navigation menu items
- ✅ Theme toggle
- ✅ Authentication buttons
- ✅ Search and filter buttons
- ✅ Bookmark buttons
- ✅ Navigation arrows
- ✅ Form submission buttons

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Protected API routes
- CORS configuration
- Input validation and sanitization

## 🌐 Deployment

### Frontend (Vercel/Netlify)
1. Build the frontend: `npm run build`
2. Deploy the `build` folder
3. Set environment variables for API URL

### Backend (Heroku/Railway)
1. Set up MongoDB Atlas
2. Configure environment variables
3. Deploy the backend
4. Update frontend API URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- Quran data sourced from reliable Islamic sources
- Built with modern web technologies
- Inspired by the need for accessible Quran reading applications

## 📞 Support

If you have any questions or need help, please open an issue on GitHub.

---

**Made with ❤️ for the Muslim community** 