# ♻️ Recycle AI: AI-Powered Waste Classification & Smart Recycling Management System

![Course](https://img.shields.io/badge/Course-CSE%204104%20(Software%20Development%20III)-blue?style=flat-square) ![Team](https://img.shields.io/badge/Team-CSE4104--7G--T01-purple?style=flat-square) ![Status](https://img.shields.io/badge/Status-System%20Design-blue?style=flat-square)

**Recycle AI** is an AI-powered waste classification and smart recycling management platform designed to simplify waste segregation and encourage sustainable waste management practices. By combining AI-based image recognition, intelligent recycling recommendations, and waste collection management, the platform aims to help individuals identify waste materials, understand proper disposal methods, and connect with suitable recycling facilities.

---

## 👥 Team Details

| **No.** | **Name** | **Student ID** | **Role** | **GitHub** |
|---|---|---|---|---|
| **1** | SK. Tasnim Ur Rahman | 11230321460 | **Team Leader & Backend Developer** | [sktasnim2005](https://github.com) |
| **2** | Redowan Hasan Akash | 11230321475 | **Frontend Developer** | [rhakash008](https://github.com) |
| **3** | Mehrin Mim | 11230321450 | **AI & Database Developer** | [mehrinmim](https://github.com) |

*Note: These are the proposed initial roles and responsibilities. They may be adjusted during development.*

---

## 🚀 The Problem We Are Solving

Improper waste segregation and limited access to recycling information create challenges for individuals and waste management services.

- **Incorrect Waste Segregation:** People often struggle to distinguish recyclable, non-recyclable, organic, and hazardous waste materials.
- **Lack of Recycling Knowledge:** Many people do not know how to properly dispose of or recycle specific waste items.
- **Limited Recycling Accessibility:** Finding suitable recycling facilities for particular waste categories can be difficult.
- **Unorganized Waste Collection:** The lack of a centralized platform makes it difficult for users to coordinate waste collection services.
- **Limited Waste Management Insights:** Without organized data, monitoring recycling activities and understanding waste patterns becomes challenging.

Recycle AI aims to address these challenges through an integrated AI-powered recycling platform.

---

## 🛠️ Key Features

- **AI-Powered Waste Classification:** Users can upload or capture waste images, and an AI image classification model identifies the material category and provides a confidence score.
- **Intelligent Recycling Assistant (Google Gemini API):** Generates contextual recycling instructions, disposal recommendations, and reuse suggestions based on the identified waste category.
- **Smart Recycling Guidance:** Provides information about whether an item can be recycled, reused, composted, or requires special disposal.
- **Recycling Center Locator:** Helps users discover suitable recycling facilities based on location and accepted waste categories.
- **Waste Collection Management:** Allows users to submit collection requests and monitor their request status.
- **User Dashboard & History:** Maintains users' classification history, recycling activities, and collection requests.
- **Eco-Points & Rewards:** Encourages sustainable behavior through a proposed points and achievement system.
- **Admin Dashboard & Analytics:** Enables administrators to manage users, recycling facilities, collection requests, and platform statistics.

---

## 🤖 AI Integration

Recycle AI will use existing AI models and APIs to implement its intelligent features instead of building a large image classification model entirely from scratch.

| **AI Service** | **Purpose** |
|---|---|
| **Hugging Face** | Pre-trained image classification models for identifying waste categories |
| **Google Gemini API** | Generating contextual recycling instructions and disposal recommendations |

### Proposed AI Workflow

1. A user uploads an image of waste through the React.js frontend.
2. The image is sent to the Node.js backend.
3. The backend communicates with a suitable Hugging Face image classification model.
4. The model returns the predicted waste category and confidence score.
5. Google Gemini API generates relevant recycling guidance using the classification result and verified recycling information.
6. The backend processes the response and stores relevant records in PostgreSQL.
7. The classification result and recycling recommendations are displayed to the user.

**Workflow:** `User Upload → React.js → Node.js/Express → Hugging Face → Gemini API → PostgreSQL → AI Results`

---

## 🏗️ Initial Technology Stack

| **Layer** | **Technology Choice** |
|---|---|
| **Frontend** | React.js, Tailwind CSS |
| **Backend** | Node.js, Express.js |
| **Database** | PostgreSQL |
| **AI Image Classification** | Hugging Face |
| **Generative AI** | Google Gemini API |
| **API Communication** | REST API |
| **Version Control** | Git & GitHub |
| **UI/UX Design** | Figma |
| **API Testing** | Postman |
| **Deployment** | Vercel, Render |

---

## 🌱 What Makes Recycle AI Different?

Unlike a basic waste classification application that only identifies materials, Recycle AI aims to connect identification with practical recycling actions.

- **Classification to Action:** Goes beyond identifying waste by explaining what users should do next.
- **Contextual Recycling Recommendations:** Provides guidance based on the identified material and verified recycling information.
- **Location-Based Recycling Support:** Connects waste categories with suitable recycling facilities.
- **Integrated Collection Management:** Bridges the gap between individuals and waste collection services.
- **Environmental Engagement:** Encourages recycling participation through eco-points and activity tracking.
- **Data-Driven Insights:** Helps administrators understand waste classification patterns and recycling activities.

The objective is to create a unified platform that connects AI-powered waste identification, recycling education, and smart waste management.

---

## 📂 Project Structure (Planned)

```text
recycle-ai/
│
├── client/                     # React.js frontend application
│   ├── public/
│   └── src/
│       ├── components/          # Reusable UI components
│       ├── pages/               # Application pages
│       ├── services/             # API communication
│       ├── hooks/                # Custom React hooks
│       └── assets/               # Images and static resources
│
├── server/                     # Node.js & Express.js backend API
│   ├── controllers/              # Request handling
│   ├── routes/                   # API routes
│   ├── middleware/               # Authentication and validation
│   ├── services/                 # AI and business logic
│   ├── config/                   # Database and API configuration
│   └── server.js
│
├── database/                   # PostgreSQL schemas and migrations
│
├── docs/                       # Course submissions and documentation
│
├── .gitignore
└── README.md
```

---

## Branches

| **Branch** | **Purpose** |
| --- | --- |
| `main` | Stable, submission-ready code |
| `development` | Merged work in progress |
| `frontend` | UI work |
| `backend` | Core systems infrastructure including API and database work |
| `ai-integration` | Gemini and GitHub API work |

Every member pushes to GitHub every week with clear commit messages, using separate branches.

---

## 📅 Initial Development Roadmap

- [x] Week 01 — Team Formation & Initial Project Idea Selection
- [x] Week 02 — Project Proposal Submission
- [x] Week 03 — Software Requirements Specification(SRS)
- [x] Week 04 — System Design & Software Architecture
- [ ] UI/UX Design
- [ ] Frontend Development
- [ ] Backend API Development
- [ ] AI Image Classification Integration
- [ ] Gemini API Integration
- [ ] Recycling Center & Collection Management
- [ ] Testing & Evaluation
- [ ] Final Deployment & Documentation

---

## 🎓 Academic Information

| **Information** | **Details** |
|---|---|
| University | Northern University of Business & Technology Khulna (NUBTK) |
| Department | Computer Science & Engineering |
| Course | Software Development III |
| Course Code | CSE4104 |
| Project | Recycle AI |
| Team Size | 3 Members |

---

<p align="center">
  <h3>♻️ Recycle AI</h3>
  <strong>Identify Waste. Recycle Smart. Build a Greener Future.</strong>
</p>
