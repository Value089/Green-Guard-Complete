# 🌱 Green Guard - Full Stack Plant Management Platform

<div align="center">

![Green Guard](https://img.shields.io/badge/Green%20Guard-FullStack-green?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3-blue?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green?style=for-the-badge&logo=mongodb)

**A comprehensive plant identification, care management, and community platform built with modern web technologies.**

[Features](#-features) • [Tech Stack](#-tech-stack) • [Installation](#-getting-started) • [API Documentation](#-api-documentation) • [Deployment](#-deployment)

</div>

---

## ✨ Features

### 🔍 Plant Identification
- **AI-Powered Recognition**: Upload plant images and get instant identification using PlantNet API
- **Detailed Plant Information**: Access comprehensive details about identified plants including care instructions
- **Image Upload**: Support for multiple image formats with Cloudinary cloud storage

### 🌿 Plant Management
- **Personal Plant Collection**: Track and manage your plant collection
- **Care Reminders**: Get notifications for watering, fertilizing, and maintenance
- **Plant Health Monitoring**: Monitor your plants' health and growth progress
- **Adoption Hub**: Browse and adopt plants from the community

### 👥 Social Features
- **Community Feed**: Share your plant journey with photos and updates
- **Explore Page**: Discover plants and connect with other gardeners
- **User Profiles**: Customizable profiles with plant collections and activity
- **Follow System**: Follow other users and see their plant updates
- **Messaging**: Direct messaging between users
- **Plant Adoption Map**: Interactive map showing plant adoption locations

### 🔐 Authentication & Security
- **Email Verification**: Secure email verification with OTP via EmailJS
- **Google OAuth**: One-click login with Google account
- **JWT Authentication**: Secure token-based authentication
- **Password Reset**: Forgot password functionality with email reset links
- **Protected Routes**: Secure access to authenticated features

### 📱 User Experience
- **Responsive Design**: Mobile-first design that works on all devices
- **Dark Mode Support**: Theme switching for comfortable viewing
- **Real-time Updates**: Live notifications and updates
- **Intuitive Navigation**: Easy-to-use interface with smooth animations

---

## 🛠 Tech Stack

### Frontend
- **React 18.3** - Modern UI library
- **Vite** - Fast build tool and dev server
- **React Router 7** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **EmailJS** - Email service integration
- **@react-oauth/google** - Google OAuth integration
- **Leaflet & React-Leaflet** - Interactive maps
- **GSAP** - Animation library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **Bcrypt** - Password hashing
- **Cloudinary** - Cloud image storage and management
- **Multer** - File upload handling
- **Axios** - HTTP client for external APIs
- **PlantNet API** - Plant identification service

### DevOps & Deployment
- **Vercel** - Frontend hosting
- **Render** - Backend hosting
- **MongoDB Atlas** - Cloud database
- **Cloudinary** - Cloud image storage

---

## 📁 Project Structure

```
Green Guard/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   │   ├── AuthOverlay.jsx
│   │   │   ├── Navigation.jsx
│   │   │   ├── OTPVerification.jsx
│   │   │   └── ...
│   │   ├── pages/          # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── FeedPage.jsx
│   │   │   ├── ExplorePage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   ├── DetectPage.jsx
│   │   │   └── ...
│   │   ├── utils/          # Utility functions
│   │   │   ├── api.js
│   │   │   └── emailjs.js
│   │   ├── App.jsx         # Main app component
│   │   └── main.jsx         # Entry point
│   ├── public/             # Static assets
│   ├── vercel.json         # Vercel configuration
│   └── package.json
│
├── backend/                 # Node.js backend server
│   ├── routes/             # API routes
│   │   ├── auth.js         # Authentication routes
│   │   ├── users.js        # User management
│   │   ├── posts.js        # Post/feed routes
│   │   ├── plants.js       # Plant management
│   │   ├── identify.js     # Plant identification
│   │   ├── adoptions.js    # Plant adoption
│   │   ├── messages.js     # Messaging
│   │   └── notifications.js # Notifications
│   ├── models/             # MongoDB models
│   │   ├── User.js
│   │   ├── Post.js
│   │   ├── Plant.js
│   │   └── ...
│   ├── middleware/         # Express middleware
│   │   └── authMiddleware.js
│   ├── utils/              # Utility functions
│   │   ├── otpUtils.js
│   │   └── cloudinary.js
│   ├── server.js           # Express server setup
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local or MongoDB Atlas)
- **Google Cloud Console** account (for OAuth)
- **EmailJS** account (for email verification)
- **Cloudinary** account (for image storage)
- **PlantNet API** key (for plant identification)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Value089/Green-Guard-FullStack.git
   cd Green-Guard-FullStack
   ```

2. **Install dependencies**
   ```bash
   # Install frontend dependencies
   cd frontend
   npm install
   
   # Install backend dependencies
   cd ../backend
   npm install
   ```

3. **Set up environment variables**

   **Backend** (create `backend/.env`):
   ```env
   # MongoDB
   MONGODB_URI=your_mongodb_connection_string
   
   # JWT Secret
   JWT_SECRET=your_super_secret_jwt_key
   
   # Server
   PORT=5000
   FRONTEND_URL=http://localhost:5173
   
   # Cloudinary
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   
   # PlantNet API (optional)
   PLANTNET_API_KEY=your_plantnet_api_key
   ```

   **Frontend** (create `frontend/.env`):
   ```env
   # API Base URL
   VITE_API_URL=http://localhost:5000
   
   # Google OAuth
   VITE_GOOGLE_CLIENT_ID=your_google_client_id
   
   # Google Maps (optional)
   VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key
   ```

4. **Start the development servers**

   **Backend** (from `backend/` directory):
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5000`

   **Frontend** (from `frontend/` directory):
   ```bash
   npm run dev
   ```
   App will run on `http://localhost:5173`

---

## 📡 API Documentation

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | User login | No |
| POST | `/api/auth/google` | Google OAuth login | No |
| POST | `/api/auth/verify-email` | Verify email with OTP | No |
| POST | `/api/auth/resend-email-verification` | Resend verification OTP | No |
| POST | `/api/auth/forgot-password` | Request password reset | No |
| POST | `/api/auth/reset-password` | Reset password with token | No |

### User Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/users/me` | Get current user profile | Yes |
| GET | `/api/users/:username` | Get user by username | Yes |
| PUT | `/api/users/me` | Update user profile | Yes |
| POST | `/api/users/me/profile-picture` | Upload profile picture | Yes |
| GET | `/api/users/:username/followers` | Get user followers | Yes |
| GET | `/api/users/:username/following` | Get user following | Yes |
| POST | `/api/users/:username/follow` | Follow a user | Yes |
| DELETE | `/api/users/:username/follow` | Unfollow a user | Yes |

### Plant Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/identify` | Identify plant from image | Yes |
| GET | `/api/plants` | Get user's plants | Yes |
| POST | `/api/plants` | Add new plant | Yes |
| GET | `/api/plants/:id` | Get plant details | Yes |
| PUT | `/api/plants/:id` | Update plant | Yes |
| DELETE | `/api/plants/:id` | Delete plant | Yes |

### Post/Feed Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/posts` | Get feed posts | Yes |
| POST | `/api/posts` | Create new post | Yes |
| GET | `/api/posts/:id` | Get post details | Yes |
| PUT | `/api/posts/:id` | Update post | Yes |
| DELETE | `/api/posts/:id` | Delete post | Yes |
| POST | `/api/posts/:id/like` | Like/unlike post | Yes |
| POST | `/api/posts/:id/comment` | Add comment | Yes |

### Adoption Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/adoptions` | Get available adoptions | Yes |
| POST | `/api/adoptions` | Create adoption listing | Yes |
| GET | `/api/adoptions/:id` | Get adoption details | Yes |
| POST | `/api/adoptions/:id/request` | Request adoption | Yes |

### Messaging Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/messages` | Get conversations | Yes |
| GET | `/api/messages/:username` | Get messages with user | Yes |
| POST | `/api/messages/:username` | Send message | Yes |

---

## 🌐 Deployment

### Frontend (Vercel)

1. Push code to GitHub
2. Import project in Vercel
3. Set environment variables:
   - `VITE_API_URL` - Your backend URL
   - `VITE_GOOGLE_CLIENT_ID` - Google OAuth client ID
4. Deploy

### Backend (Render)

1. Connect GitHub repository
2. Set build command: `cd backend && npm install`
3. Set start command: `cd backend && npm start`
4. Add environment variables (same as `backend/.env`)
5. Deploy

### Environment Variables for Production

**Frontend (Vercel)**:
- `VITE_API_URL` - Backend API URL (e.g., `https://your-backend.onrender.com`)
- `VITE_GOOGLE_CLIENT_ID` - Google OAuth Client ID
- `VITE_GOOGLE_MAPS_API_KEY` - Google Maps API key (optional)

**Backend (Render)**:
- `MONGODB_URI` - MongoDB Atlas connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `FRONTEND_URL` - Frontend URL (e.g., `https://your-app.vercel.app`)
- `CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name
- `CLOUDINARY_API_KEY` - Cloudinary API key
- `CLOUDINARY_API_SECRET` - Cloudinary API secret

---

## 🔧 Configuration

### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create OAuth 2.0 credentials
3. Add authorized JavaScript origins:
   - `http://localhost:5173` (development)
   - `https://your-app.vercel.app` (production)
4. Copy Client ID to `VITE_GOOGLE_CLIENT_ID`

### EmailJS Setup

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Create email service and template
3. Use template variables: `{{to_email}}` and `{{otp}}`
4. Add domain to allowed domains in EmailJS dashboard

### Cloudinary Setup

1. Sign up at [Cloudinary](https://cloudinary.com/)
2. Get cloud name, API key, and API secret
3. Add to backend environment variables

---

## 🎨 Features in Detail

### Plant Identification
- Upload plant images
- Get instant AI-powered identification
- View detailed plant information
- Save identified plants to collection

### Social Feed
- Create posts with images
- Like and comment on posts
- Follow other users
- View personalized feed

### Plant Adoption
- Browse available plants for adoption
- Create adoption listings
- Request to adopt plants
- View adoption map

### Messaging
- Direct messaging between users
- Real-time conversation updates
- User search functionality

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 Author

**Value089**

- GitHub: [@Value089](https://github.com/Value089)
- Repository: [Green-Guard-FullStack](https://github.com/Value089/Green-Guard-FullStack)

---

## 🙏 Acknowledgments

- [PlantNet](https://plantnet.org/) - Plant identification API
- [Cloudinary](https://cloudinary.com/) - Image storage and management
- [EmailJS](https://www.emailjs.com/) - Email service
- [Vercel](https://vercel.com/) - Frontend hosting
- [Render](https://render.com/) - Backend hosting

---

<div align="center">

**Made with 🌱 by the Green Guard Team**

⭐ Star this repo if you find it helpful!

</div>
