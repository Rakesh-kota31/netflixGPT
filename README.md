# 🎬 Netflix GPT

An AI-powered movie discovery app built with **React**, **Redux**, **Firebase**, and **Google's Gemini AI**.

Browse thousands of movies, get personalized recommendations, watch trailers, and enjoy a beautiful Netflix-inspired interface.

---

## ✨ Features

- 🎥 **Browse Movies** – Popular, Top Rated, Upcoming & Now Playing collections from TMDB
- 🤖 **AI Recommendations** – Get smart movie suggestions using Google's Gemini AI
- 📺 **Watch Trailers** – Stream trailers directly in the app
- 🔐 **Secure Login** – Email/password authentication with Firebase
- 🎨 **Beautiful UI** – Modern, responsive design with glass-morphism effects
- ⚡ **Fast & Smooth** – Built with Vite for lightning-fast development and production builds

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React + Vite** | Frontend framework & build tool |
| **Redux Toolkit** | State management & caching |
| **Firebase Auth** | User authentication |
| **TMDB API** | Movie database |
| **Google Gemini AI** | AI-powered recommendations |
| **Tailwind CSS** | Styling |

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) v18+ 
- npm or yarn

### 1. Clone & Install

```bash
git clone https://github.com/Rakesh-kota31/netflixgpt.git
cd netflixgpt
npm install
```

### 2. Set Up Environment Variables

Create a `.env.local` file in the project root:

```env
# Firebase
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# TMDB API
VITE_TMDB_API_KEY=your_tmdb_api_key

# Google Gemini AI
VITE_GEMINI_API_KEY=your_gemini_api_key
```

### 3. Run the App

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔑 Getting API Keys

### Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Register a web app
4. Copy your config values to `.env.local`
5. Enable **Email/Password** authentication in Firebase

### TMDB API Key
1. Sign up at [TMDB Developer](https://www.themoviedb.org/settings/api)
2. Generate a **v3 API key**
3. Add it to `.env.local` as `VITE_TMDB_API_KEY`

### Gemini API Key
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Create an API key
3. Add it to `.env.local` as `VITE_GEMINI_API_KEY`

---

## 📦 Build & Deploy

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

Output files will be in the `dist/` folder. Deploy to Netlify, Vercel, or any static hosting.

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **No movies showing** | Check TMDB API key in `.env.local` |
| **Can't sign in** | Verify Firebase keys match your project |
| **AI not working** | Ensure `VITE_GEMINI_API_KEY` is correct |
| **Styling issues** | Make sure Tailwind CSS is imported in `index.css` |

---

## 📝 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

---

## 📄 License

This project is open source. Feel free to fork and customize!

---

## 👤 Author

**Rakesh Kota**  
[GitHub](https://github.com/Rakesh-kota31) | [Project Repo](https://github.com/Rakesh-kota31/netflixgpt)

---

Enjoy discovering amazing movies! 🍿🎬
