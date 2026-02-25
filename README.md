# 🏛 CivicConnect — Citizen & Politician Engagement Platform

A full React frontend for improving interaction between citizens and politicians.

---

## 📁 Project Structure

```
civic-connect/
├── public/
│   └── index.html
├── src/
│   ├── App.js                         ← Main app + routing logic
│   ├── index.js                       ← React entry point
│   │
│   ├── data/                          ← Static mock data
│   │   ├── politicians.js
│   │   ├── petitions.js
│   │   ├── forumPosts.js
│   │   └── events.js
│   │
│   ├── styles/                        ← CSS files (split by concern)
│   │   ├── global.css                 ← CSS variables, body reset
│   │   ├── components.css             ← Shared UI (navbar, cards, buttons)
│   │   └── auth.css                   ← Auth/login page styles
│   │
│   ├── components/                    ← Reusable components
│   │   ├── Navbar.js
│   │   ├── Modal.js
│   │   ├── Toast.js
│   │   ├── Steps.js                   ← Step indicator for multi-step forms
│   │   └── auth/                      ← Auth sub-components
│   │       ├── LeftPanel.js
│   │       ├── RoleSelector.js
│   │       ├── CitizenLogin.js
│   │       ├── CitizenRegister.js
│   │       ├── PoliticianLogin.js
│   │       └── PoliticianRegister.js
│   │
│   └── pages/                         ← One file per route/page
│       ├── AuthPage.js                ← Login/Register orchestrator
│       ├── HomePage.js
│       ├── PoliticiansPage.js
│       ├── PetitionsPage.js
│       ├── ForumPage.js
│       ├── EventsPage.js
│       └── DashboardPage.js
│
├── package.json
└── README.md
```

---

## 🚀 How to Run in VS Code

### Step 1 — Open the project
```bash
# Open VS Code in the project folder
code civic-connect
```

### Step 2 — Install dependencies
```bash
npm install
```

### Step 3 — Start the development server
```bash
npm start
```

The app will open automatically at **http://localhost:3000**

---

## 🔧 Other Useful Commands

| Command | Description |
|---|---|
| `npm start` | Start dev server (hot reload) |
| `npm run build` | Build for production |
| `npm test` | Run tests |

---

## 📄 Pages & Routes

| Page | Description |
|---|---|
| **Auth (Login/Register)** | Role selector → Citizen or Politician flow |
| **Home** | Hero, feature strip, latest community updates |
| **Politicians** | Browse & search representatives, view profiles, send messages |
| **Petitions** | Sign active petitions with live progress bars |
| **Forum** | Citizen + official posts, like, comment, publish |
| **Events** | Town halls calendar, event registration |
| **Dashboard** | Personal overview, messages, grievances, settings |

---

## 🎨 Tech Stack

- **React 18** (Create React App)
- **Vanilla CSS** (no external UI library)
- **Google Fonts** — Playfair Display + DM Sans
- No backend — all data is local/mock
