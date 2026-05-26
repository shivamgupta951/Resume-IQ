# 🤖 ResumeIQ — AI-Powered Resume Analyzer

A full-stack MERN application that analyzes resumes using **OpenRouter AI**, providing ATS scoring, job description matching, skill gap detection, and personalized career suggestions.

---

## ✨ Features

### Core
- 📄 **PDF Resume Upload** — Drag & drop with Multer
- 🎯 **ATS Score Calculation** — Section-by-section breakdown
- 🔗 **Job Description Matching** — Paste any JD for tailored analysis
- 🔍 **Missing Skills Detection** — Know exactly what to add
- 🧠 **OpenRouter AI Insights** — Deep, personalized career advice
- 📊 **Dashboard Analytics** — Score trends, skill frequency, distributions

### Analysis
- Skill analysis (found vs missing)
- AI-generated suggestions (numbered, actionable)
- Resume optimization feedback
- Section scoring via radar chart
- Re-analyze with updated JD

### Extra
- 🎤 **Interview Prep** — AI-generated questions per resume
- 📋 **Resume Templates** — 6 ATS-optimized templates
- 🌙 **Dark / Light Mode** — daisyUI themes
- 🔐 **JWT Authentication** — Secure login/register
- 📱 **Fully Responsive** — Mobile-first design

---

## 🚀 Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS, daisyUI, Recharts |
| Backend | Node.js, Express.js, MongoDB, Mongoose |
| AI | OpenRouter (GPT-3.5 Turbo) |
| Auth | JWT + bcryptjs |
| Upload | Multer (memory storage) |
| PDF | pdf-parse |

---

## 📁 Project Structure

```
resume-analyzer/
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── resumeController.js
│   │   ├── analysisController.js
│   │   └── dashboardController.js
│   ├── middleware/
│   │   ├── auth.js          # JWT protect
│   │   ├── upload.js        # Multer PDF
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   └── Resume.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── resume.js
│   │   ├── analysis.js
│   │   └── dashboard.js
│   ├── utils/
│   │   ├── openrouter.js      # OpenRouter AI calls
│   │   └── pdfParser.js
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/ui/
│   │   │   ├── Layout.jsx
│   │   │   ├── ScoreRing.jsx
│   │   │   ├── StatCard.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Upload.jsx
│   │   │   ├── Results.jsx
│   │   │   ├── History.jsx
│   │   │   ├── Templates.jsx
│   │   │   └── InterviewPrep.jsx
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── helpers.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── vite.config.js
└── package.json
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- OpenRouter API key ([get here](https://openrouter.ai))

### 1. Clone & Install
```bash
git clone <your-repo>
cd resume-analyzer
npm run install:all
```

### 2. Configure Backend
```bash
cd backend
cp .env.example .env
```
Edit `.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/resume-analyzer
JWT_SECRET=your_super_secret_key_change_this
OPENROUTER_API_KEY=your_openrouter_api_key
NODE_ENV=development
```

### 3. Run Development Servers
```bash
# From root (runs both simultaneously)
npm run dev

# Or separately:
npm run dev:backend    # http://localhost:5000
npm run dev:frontend   # http://localhost:5173
```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |

### Resumes
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/resumes` | Upload & analyze PDF |
| GET | `/api/resumes` | List user's resumes |
| GET | `/api/resumes/:id` | Get single resume |
| DELETE | `/api/resumes/:id` | Delete resume |
| POST | `/api/resumes/:id/reanalyze` | Re-analyze with new JD |

### Analysis
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/analysis/:id/interview-questions` | Generate interview Qs |
| POST | `/api/analysis/:id/optimize` | Optimize for job role |
| POST | `/api/analysis/compare` | Compare multiple resumes |

### Dashboard
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard/stats` | Get analytics data |

---

## 🗺️ Roadmap

- [ ] DOCX support (mammoth.js)
- [ ] Resume builder (in-app editor)
- [ ] LinkedIn profile analysis
- [ ] Resume ranking system
- [ ] Multi-language support
- [ ] Downloadable PDF reports
- [ ] Resume comparison tool UI
- [ ] OAuth (Google/GitHub login)

---

## 📝 License

MIT — free to use, modify, and distribute.

Built with ❤️ using MERN Stack + OpenRouter AI
