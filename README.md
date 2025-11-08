# 🌊 Shortwave — MERN URL Shortener

**Shortwave** is a modern, lightning-fast **URL shortener** built using the **MERN stack** (MongoDB, Express, React, Node.js) enhanced with **anime.js** for smooth, aesthetic animations.  
It delivers an elegant and responsive experience — paste a long link, get a short one instantly.

---

## ✨ Features

- 🔗 Instant short URL generation  
- 🧠 Custom alias support  
- ⚡ Fast API and MongoDB integration  
- 💫 Smooth UI animations with anime.js  
- 📱 Responsive dark UI  
- 🧰 Vite-powered React frontend  
- 🛡️ Seamless backend proxy (no CORS issues)

---

## 🧱 Project Structure

```
Shortwave/
├── backend/
│   ├── server.js
│   ├── routes/
│   │   └── UrlRoutes.js
│   ├── models/
│   │   └── Url.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── components/
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   └── css/
│   │   │       ├── style.css
│   │   │       └── about.css
│   ├── vite.config.js
│   ├── package.json
│   └── .env
│
└── README.md
```

---

## ⚙️ Tech Stack

**Frontend:** React 19, Vite, anime.js, React Router DOM, TailwindCSS (optional)  
**Backend:** Node.js, Express 5, MongoDB (Mongoose), nanoid, dotenv, cors  

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/<your-username>/shortwave.git
cd shortwave
```

### 2️⃣ Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file:
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/urlshortener
PORT=5050
```
Run:
```bash
npm run dev
```
✅ Expected Output:
```
✅ MongoDB Connected Successfully
🚀 Server running at http://localhost:5050
```

### 3️⃣ Frontend Setup
```bash
cd ../frontend
npm install
```
Create `.env`:
```env
VITE_PROXY_TARGET=http://localhost:5050
VITE_API_BASE_URL=
```
Start frontend:
```bash
npm run dev
```
🌐 Open → [http://localhost:5173](http://localhost:5173)

---

## 🌐 API Routes

### ➤ POST `/shorten`
**Request:**
```json
{
  "longUrl": "https://example.com/very/long/link",
  "customCode": "myAlias"
}
```
**Response:**
```json
{
  "shortUrl": "http://localhost:5050/myAlias"
}
```

### ➤ GET `/:code`
Redirects instantly to the original long URL.

---

## 🧠 How It Works
1. User submits a long URL  
2. Backend checks database for existing entry  
3. Generates a unique code using `nanoid`  
4. Saves and returns the short URL  
5. Visiting the short URL redirects to the original link  

---

## 💫 Animations (anime.js)

Shortwave uses **anime.js** for:
- Smooth fade-in and form transitions  
- Button micro-press effects  
- Floating background “orbs”  
- Confetti burst on success  
- Field glow on focus and subtle motion feedback  

All animations are subtle, fluid, and performance-optimized.

---

## 🧹 Maintenance Commands

```bash
npm prune
npm dedupe
npx depcheck
```

---

## ⚡ Environment Variables

| Key | Description | Example |
|-----|--------------|----------|
| `MONGO_URI` | MongoDB Atlas URI | `mongodb+srv://user:pass@cluster.mongodb.net/urlshortener` |
| `PORT` | Backend server port | `5050` |
| `VITE_PROXY_TARGET` | Vite proxy for dev | `http://localhost:5050` |
| `VITE_API_BASE_URL` | Production API base | `https://shortwave.onrender.com` |

---

## 🧰 Common Scripts

**Backend**
| Command | Description |
|----------|-------------|
| `npm run dev` | Run backend with nodemon |
| `npm start` | Run backend in production |

**Frontend**
| Command | Description |
|----------|-------------|
| `npm run dev` | Start React app with Vite |
| `npm run build` | Build for production |
| `npm run preview` | Preview built app |

---

## 🌍 Deployment (Recommended)

- **Backend:** Render / Railway  
- **Database:** MongoDB Atlas  
- **Frontend:** Vercel / Netlify  

Steps:
1. Deploy backend → copy live API URL  
2. Add environment variables in both projects  
3. Update `VITE_API_BASE_URL` to backend URL in frontend `.env`  
4. Deploy frontend build  

---

## 🧭 Future Enhancements

- 📊 URL analytics dashboard  
- 🔐 Authenticated user links  
- ⏰ Link expiration and limits  
- 📱 QR code generation  

---

## 👨‍💻 Author

Developed by **Praneet Parameshwar Hukkeri**  
Built with ❤️ using React, Node.js, Express, MongoDB, and anime.js.

---

## 📜 License

Licensed under the **MIT License**

---

> “Speed, Simplicity, and Elegance — all in one link.”  
> — *Shortwave*
