# PrepAI — Voice-Based Mock Interview Platform

PrepAI is a full-stack mock interview web application designed to help candidates practice technical and behavioral interviews through a personalized, voice-based interview experience.

Users can configure an interview based on their **role, experience level, technology stack, and interview type**, answer questions using their voice, and receive structured feedback based on their responses.

## ✨ Features

* 🔐 **Authentication** — Firebase Email/Password & Google Sign-In
* 🎯 **Personalized Interviews** — Role, experience, tech stack, and interview type
* 🎙️ **Voice Interaction** — Browser Web Speech API for speech recognition and text-to-speech
* 📚 **Question Bank** — Role-specific and interview-type-specific questions
* 🧠 **Response Evaluation** — Keyword matching, answer-length analysis, and topic coverage
* 📊 **Performance Feedback** — Scores, strengths, and areas for improvement
* 💾 **Interview History** — Sessions and results stored in Firebase Firestore
* 📱 **Responsive UI** — Built with Tailwind CSS and a modern glassmorphism design

## 🛠️ Tech Stack

* **Frontend & Backend:** Next.js 14, React, TypeScript
* **Authentication:** Firebase Authentication
* **Database:** Cloud Firestore
* **Voice:** Web Speech API
* **Evaluation:** JavaScript-based scoring engine
* **Styling:** Tailwind CSS
* **Deployment:** Vercel

## 🔄 How It Works

```text
Login
  ↓
Configure Interview
  ↓
Start Voice Interview
  ↓
Answer Questions
  ↓
Response Evaluation
  ↓
Feedback Report
  ↓
Interview History
```

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/ilmarais008/PrepAI.git
cd PrepAI
```

### Install dependencies

```bash
npm install
```

### Configure Firebase

Create a `.env.local` file in the project root and add your Firebase configuration:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

> Never commit your `.env.local` file or private credentials to GitHub.

### Run locally

```bash
npm run dev
```

Then open `http://localhost:3000`.

## 📌 Project

PrepAI was developed as a Major Project to explore the use of **Next.js, Firebase, browser-based voice technologies, and automated response evaluation** to create an interactive interview preparation platform.

## 👩‍💻 Author

**Ilma Rais**
Computer Science Engineering Graduate

GitHub: https://github.com/ilmarais008
le.
- Authentication and interview results are stored in Firebase.
