# תוכנית: אתר ציור אנימה לפלג — פרויקט חדש מאפס

## Context
אפליקציה עצמאית לחלוטין ללימוד ציור אנימה ומנגה בסגנון שונן (נארוטו, פוקימון).
פלג מצייר על נייר פיזי — האתר מציג הדרכות step-by-step עם תמונות שנוצרות בזמן אמת
דרך Google Gemini API. שלושה שלבים: פנים → גוף מלא → מתקדם (תנועות + כמה דמויות).
כל ההדרכות פתוחות מההתחלה.

---

## שלב 0 — ניקוי וגיט חדש

1. מחיקת כל הקבצים הישנים מ-`/home/user/EnglishforPeleg/`
2. יצירת GitHub repo חדש בשם `AnimePeleg` דרך `mcp__github__create_repository`
3. `git init` + חיבור ל-remote החדש

---

## מבנה הפרויקט החדש

```
/home/user/EnglishforPeleg/     ← אותה תיקייה, תוכן חדש לגמרי
├── app/
│   ├── layout.tsx              ← RTL, Heebo font
│   ├── globals.css
│   ├── page.tsx                ← דף ראשי: 3 שלבים + כרטיסי הדרכות
│   ├── [tutorialId]/
│   │   └── page.tsx            ← מציג הדרכה step-by-step
│   └── api/
│       └── generate/
│           └── route.ts        ← POST { prompt } → { imageBase64, mimeType }
├── components/
│   ├── StageSection.tsx        ← כותרת שלב + גריד כרטיסים
│   ├── TutorialCard.tsx        ← כרטיס הדרכה עם gradient
│   └── GeneratedImage.tsx      ← טוען תמונה מ-API + sessionStorage cache
├── lib/
│   └── tutorials.ts            ← כל נתוני ההדרכות
├── package.json                ← next, react, tailwind, framer-motion, @google/generative-ai
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
├── postcss.config.js
└── .env.example
```

---

## תוכן ההדרכות (`lib/tutorials.ts`)

### פנים (4 הדרכות)
- פנים אנימה בסיסיות — 5 שלבים
- פנים נארוטו — 4 שלבים
- פנים פיקאצ'ו — 4 שלבים
- הבעות פנים — 4 שלבים

### גוף מלא (3 הדרכות)
- דמות אנימה עומדת — 5 שלבים
- נארוטו גוף מלא — 5 שלבים
- פיקאצ'ו גוף מלא — 4 שלבים

### מתקדם (4 הדרכות)
- תנוחת לחימה — 5 שלבים
- ריצה וקפיצה — 4 שלבים
- שתי דמויות יחד — 5 שלבים
- סצנת קרב — 5 שלבים

---

## API Route (`app/api/generate/route.ts`)

```typescript
POST { prompt: string }
→ model: 'gemini-2.0-flash-preview-image-generation'
→ responseModalities: ['Text', 'Image']
→ returns { imageBase64: string, mimeType: string }
```
env var: `GOOGLE_AI_API_KEY`

---

## Image Caching

`sessionStorage` עם מפתח `img-${tutorialId}-step${N}` — מונע קריאות כפולות ל-API.

---

## UI

- **עברית RTL**, גופן Heebo (Google Fonts)
- **צבעים לפי שלב**:
  - פנים: `from-pink-400 to-rose-500`
  - גוף מלא: `from-blue-400 to-indigo-500`
  - מתקדם: `from-orange-400 to-red-500`
- **Framer Motion** — כניסות, מעברים בין שלבים
- **Loading spinner** בזמן יצירת תמונה
- **נקודות progress** + כפתורי "הבא" / "קודם"
- **כפתור "סיימתי! 🎉"** בשלב האחרון

---

## סדר מימוש

1. ניקוי תיקייה + יצירת repo חדש ב-GitHub
2. `npx create-next-app@14` עם TypeScript + Tailwind
3. התקנת: `framer-motion @google/generative-ai`
4. `lib/tutorials.ts` — כל הנתונים
5. `app/api/generate/route.ts` — Gemini API
6. `components/` — StageSection, TutorialCard, GeneratedImage
7. `app/page.tsx` — דף ראשי
8. `app/[tutorialId]/page.tsx` — מציג הדרכה
9. Push ל-GitHub + Deploy ל-Vercel עם GOOGLE_AI_API_KEY

---

## בדיקה

1. `npm run dev` → `http://localhost:3000` — רואים 3 שלבים עם כרטיסים
2. לוחצים על הדרכה → רואים loading → תמונה נוצרת
3. מנווטים קדימה/אחורה → תמונה שנייה טוענת מ-cache מהר
4. Vercel: הוספת `GOOGLE_AI_API_KEY` ב-Environment Variables → Redeploy
