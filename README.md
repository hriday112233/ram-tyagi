
# 🦷 DentaMaster Pro Elite AI Setup Guide

App ko live karne se pehle ye steps complete karna zaroori hai:

## 1. Gemini AI Key (Analysis ke liye)
- [ai.google.dev](https://ai.google.dev/) par jayein aur API Key generate karein.
- Agar aap **Vercel** use kar rahe hain:
  - Project Settings > Environment Variables mein jayein.
  - `API_KEY` naam se variable banayein aur apni key wahan paste karein.

## 2. Firebase Database (Data Save karne ke liye)
Abhi app "Demo Mode" mein hai. Real data save karne ke liye:
1. [Firebase Console](https://console.firebase.google.com/) par naya project banayein.
2. "Web App" add karein aur wahan se `firebaseConfig` copy karein.
3. `services/firebase.ts` file mein wahan ki keys paste karein.
4. Firestore Database mein "Rules" ko `allow read, write: if true;` (Testing ke liye) par set karein.

## 3. GitHub & Vercel Deployment
1. Is code ko GitHub repository mein push karein.
2. Vercel par "Import Project" karein.
3. **Important:** Vercel Dashboard mein `API_KEY` dalna mat bhulna, warna AI kaam nahi karega.

## 4. Support
- **Technical Issue:** Aap mujhse (AI) kabhi bhi puch sakte hain.
- **Billing/Account:** Google Cloud Console ya Firebase Support portal par ticket raise karein.

---
*Created for DentaMaster Enterprise 2025*
