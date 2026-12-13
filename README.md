# TaskCatch showcase website

React + Vite site for the TaskCatch Android app. It is separate from the Android project.

## Run on your computer
Needs Node.js 20.19 or later (or 22.12 or later). Check with `node -v`.

    npm install
    npm run dev        # open the address it prints, usually http://localhost:5173

To check the production version: `npm run build`, then `npm run preview`.

## Deploy to Vercel
**Option A: from this folder**

    npx vercel         # sign in and accept the defaults (framework: Vite)
    npx vercel --prod  # prints your public address

**Option B: through GitHub**

1. Create a new public repository, for example `TaskCatch-Website`.
2. In this folder run:

       git init
       git add .
       git commit -m "TaskCatch showcase website"
       git branch -M main
       git remote add origin https://github.com/<your-username>/TaskCatch-Website.git
       git push -u origin main

3. On vercel.com choose **Add New > Project**, import the repository and press **Deploy**.
   Vercel detects Vite itself (build command `npm run build`, output `dist`).

## Changing content
- Links, features, steps, captions and technology list: `src/content.js`
- "TaskCatch in Action" screens (shown in the order listed in `screens`): `public/screens/`
- Colours and layout: `src/styles.css`

The sender's name has been removed from `approval.webp`. Do not replace it with the original.
