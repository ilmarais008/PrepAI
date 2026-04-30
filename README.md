# AI Mock Interview Web App

A Next.js 14 mock interview UI with Firebase Auth, Firestore storage, voice-powered interview practice, and feedback reporting.

## Tech Stack

- Frontend + Backend: Next.js 14
- Authentication: Firebase Auth
- Database: Firebase Firestore
- AI: Anthropic Claude API (mock route included)
- Voice: Web Speech API
- Styling: Tailwind CSS
- Deployment: Vercel

## Setup

1. Create a `.env.local` file in the project root with your Firebase variables and Anthropic API key:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
ANTHROPIC_API_KEY=your_anthropic_api_key
```

2. Enable Google authentication in your Firebase console under Authentication → Sign-in method.

3. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

## Notes

- The `app/api/ai/route.ts` file contains a placeholder endpoint for Claude API integration.
- The voice simulation uses the browser’s Web Speech API when available.
- Authentication and interview results are stored in Firebase.
