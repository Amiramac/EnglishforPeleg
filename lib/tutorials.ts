export type Stage = 'faces' | 'fullbody' | 'advanced';

export interface Step {
  number: number;
  title: string;
  description: string;
  prompt: string;
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  stage: Stage;
  emoji: string;
  steps: Step[];
}

export const STAGE_CONFIG: Record<Stage, { label: string; emoji: string; gradient: string; description: string }> = {
  faces: {
    label: 'פנים',
    emoji: '😊',
    gradient: 'from-pink-400 to-rose-500',
    description: 'לומד לצייר פנים של דמויות אנימה',
  },
  fullbody: {
    label: 'גוף מלא',
    emoji: '🧍',
    gradient: 'from-blue-400 to-indigo-500',
    description: 'לומד לצייר דמויות שלמות',
  },
  advanced: {
    label: 'מתקדם',
    emoji: '⚡',
    gradient: 'from-orange-400 to-red-500',
    description: 'תנועות, קרבות ושתי דמויות',
  },
};

export const TUTORIALS: Tutorial[] = [
  // ── FACES ──
  {
    id: 'anime-face',
    title: 'פנים אנימה בסיסיות',
    description: 'צייר פנים פשוטות בסגנון שונן',
    stage: 'faces',
    emoji: '🙂',
    steps: [
      {
        number: 1,
        title: 'עיגול הראש',
        description: 'צייר עיגול גדול לראש עם סנטר מחודד למטה',
        prompt: 'How to draw anime face step 1 of 5: Draw a large circle for the head with a pointed chin. Simple black line art on white background, shonen manga style, educational drawing tutorial.',
      },
      {
        number: 2,
        title: 'קווי עזר',
        description: 'צייר קו אמצע אנכי וקו עיניים אופקי',
        prompt: 'How to draw anime face step 2 of 5: Add a vertical center line and horizontal eye guideline on the face. Simple black line art on white background, shonen manga style, educational drawing tutorial.',
      },
      {
        number: 3,
        title: 'עיניים גדולות',
        description: 'צייר שתי עיניים גדולות ומבריקות בסגנון אנימה',
        prompt: 'How to draw anime face step 3 of 5: Draw two large sparkling shonen anime eyes with thick upper lids and highlight dots. Simple black line art on white background, educational drawing tutorial.',
      },
      {
        number: 4,
        title: 'אף, פה ואוזניים',
        description: 'הוסף אף קטן, פה פשוט ושתי אוזניים',
        prompt: 'How to draw anime face step 4 of 5: Add a small nose, simple mouth smile, and two ears on the sides. Simple black line art on white background, shonen manga style, educational drawing tutorial.',
      },
      {
        number: 5,
        title: 'שיער מחודד',
        description: 'הוסף שיער בסגנון אנימה עם עיכולים חדים',
        prompt: 'How to draw anime face step 5 of 5: Add spiky shonen anime hair with bold dynamic spikes. Simple black line art on white background, complete anime face, educational drawing tutorial.',
      },
    ],
  },
  {
    id: 'naruto-face',
    title: 'פנים נארוטו',
    description: 'הפנים של נארוטו אוזומאקי',
    stage: 'faces',
    emoji: '🍥',
    steps: [
      {
        number: 1,
        title: 'צורת הפנים',
        description: 'צייר פנים עגולות עם סנטר קצת מחודד',
        prompt: 'How to draw Naruto face step 1 of 4: Draw a round face shape with slightly pointed chin. Simple black line art on white background, Naruto manga style, educational tutorial.',
      },
      {
        number: 2,
        title: 'עיניים',
        description: 'צייר עיניים גדולות עגולות כמו של נארוטו',
        prompt: 'How to draw Naruto face step 2 of 4: Draw Naruto\'s wide round anime eyes with defined pupils. Simple black line art on white background, educational manga tutorial.',
      },
      {
        number: 3,
        title: 'שלושת הפסים',
        description: 'צייר שלושה פסים על כל לחי — הסימן של נארוטו',
        prompt: 'How to draw Naruto face step 3 of 4: Add three whisker marks on each cheek, small nose and simple mouth. Simple black line art on white background, Naruto educational tutorial.',
      },
      {
        number: 4,
        title: 'שיער נארוטו',
        description: 'צייר שיער צהוב מחודד לכל הכיוונים',
        prompt: 'How to draw Naruto face step 4 of 4: Add Naruto\'s iconic spiky blonde hair. Simple black line art on white background, complete Naruto face, educational manga tutorial.',
      },
    ],
  },
  {
    id: 'pikachu-face',
    title: "פנים פיקאצ'ו",
    description: "הפרצוף החמוד של פיקאצ'ו",
    stage: 'faces',
    emoji: '⚡',
    steps: [
      {
        number: 1,
        title: 'ראש ואוזניים',
        description: 'צייר עיגול גדול עם שני אוזניים מחודדות למעלה',
        prompt: 'How to draw Pikachu face step 1 of 4: Draw a large round head with two pointed ears with black tips. Simple black line art on white background, Pokemon educational tutorial.',
      },
      {
        number: 2,
        title: 'עיניים גדולות',
        description: 'צייר שתי עיניים עגולות עם נקודת אור לבנה',
        prompt: 'How to draw Pikachu face step 2 of 4: Draw two large round black eyes with white highlight dots and small nose. Simple black line art on white background, Pokemon educational tutorial.',
      },
      {
        number: 3,
        title: 'פה ולחיים',
        description: 'צייר פה מחייך ושני עיגולים אדומים על הלחיים',
        prompt: 'How to draw Pikachu face step 3 of 4: Add a happy smiling mouth and two round red cheek circles. Simple black line art on white background, Pokemon educational tutorial.',
      },
      {
        number: 4,
        title: 'פרטים סופיים',
        description: 'הוסף פסים חומים קטנים בבסיס האוזניים',
        prompt: 'How to draw Pikachu face step 4 of 4: Add brown stripe details at ear bases. Complete cute Pikachu face. Simple black line art on white background, Pokemon educational tutorial.',
      },
    ],
  },
  {
    id: 'expressions',
    title: 'הבעות פנים',
    description: 'רגשות שונים על פנים אנימה',
    stage: 'faces',
    emoji: '😄',
    steps: [
      {
        number: 1,
        title: 'פנים שמחות',
        description: 'עיניים בצורת קשת ופה פתוח שמח',
        prompt: 'How to draw anime expressions step 1 of 4: Happy face with arc-shaped squinting eyes and wide open smiling mouth. Simple black line art on white background, shonen manga educational tutorial.',
      },
      {
        number: 2,
        title: 'פנים כועסות',
        description: 'גבות V הפוך ועיניים מצומצמות',
        prompt: 'How to draw anime expressions step 2 of 4: Angry face with V-shaped furrowed brows, sharp narrowed eyes and tight frown. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 3,
        title: 'פנים מופתעות',
        description: 'עיניים ופה פתוחים לגמרי',
        prompt: 'How to draw anime expressions step 3 of 4: Shocked face with very wide circular eyes and dropped jaw. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 4,
        title: 'פנים נחושות',
        description: 'ביטוי נחוש כמו גיבור לפני קרב',
        prompt: 'How to draw anime expressions step 4 of 4: Determined hero face with focused sharp eyes and strong jawline. Simple black line art on white background, shonen battle-ready expression tutorial.',
      },
    ],
  },

  // ── FULL BODY ──
  {
    id: 'body-basic',
    title: 'דמות אנימה עומדת',
    description: 'גוף מלא של דמות שונן',
    stage: 'fullbody',
    emoji: '🧍',
    steps: [
      {
        number: 1,
        title: 'שלד בסיסי',
        description: 'צייר עיגולים וקווים לראש, גוף, ידיים ורגליים',
        prompt: 'How to draw anime full body step 1 of 5: Basic stick figure with circle head, oval torso, lines for arms and legs. Simple black line art on white background, shonen manga educational tutorial.',
      },
      {
        number: 2,
        title: 'נפח הגוף',
        description: 'הוסף נפח — תיבות לגוף וצילינדרים לאיברים',
        prompt: 'How to draw anime full body step 2 of 5: Add volume with rectangular torso and cylindrical arms and legs over skeleton. Simple black line art on white background, shonen manga educational tutorial.',
      },
      {
        number: 3,
        title: 'ידיים ורגליים',
        description: 'צייר ידיים עם אצבעות ורגליים עם נעליים',
        prompt: 'How to draw anime full body step 3 of 5: Draw hands with fingers and feet with shoes. Simple black line art on white background, shonen manga educational tutorial.',
      },
      {
        number: 4,
        title: 'פנים ושיער',
        description: 'הוסף פנים אנימה ושיער מחודד',
        prompt: 'How to draw anime full body step 4 of 5: Add anime face and spiky hair to the character. Simple black line art on white background, shonen manga educational tutorial.',
      },
      {
        number: 5,
        title: 'בגדים ופרטים',
        description: 'הוסף בגדים פשוטים לדמות השלמה',
        prompt: 'How to draw anime full body step 5 of 5: Add simple clothing to complete the standing shonen anime character. Simple black line art on white background, educational tutorial.',
      },
    ],
  },
  {
    id: 'naruto-body',
    title: 'נארוטו גוף מלא',
    description: 'נארוטו בתנוחת עמידה',
    stage: 'fullbody',
    emoji: '🍥',
    steps: [
      {
        number: 1,
        title: 'שלד נארוטו',
        description: 'צייר קווי שלד לדמות עומדת',
        prompt: 'How to draw Naruto full body step 1 of 5: Basic skeleton guidelines for Naruto standing. Simple black line art on white background, educational manga tutorial.',
      },
      {
        number: 2,
        title: 'נפח הגוף',
        description: 'הוסף נפח לגוף, ידיים ורגליים',
        prompt: 'How to draw Naruto full body step 2 of 5: Add body volume to torso, arms and legs. Simple black line art on white background, shonen manga educational tutorial.',
      },
      {
        number: 3,
        title: 'פנים נארוטו',
        description: 'הוסף עיניים, פסי לחיים ושיער מחודד',
        prompt: 'How to draw Naruto full body step 3 of 5: Add face with wide eyes, three whisker cheek marks and spiky hair. Simple black line art on white background, educational tutorial.',
      },
      {
        number: 4,
        title: 'חליפה כתומה',
        description: 'צייר את החליפה הכתומה-שחורה המפורסמת',
        prompt: 'How to draw Naruto full body step 4 of 5: Draw Naruto\'s iconic orange and black tracksuit with Uzumaki swirl, sandals. Simple black line art on white background, educational tutorial.',
      },
      {
        number: 5,
        title: 'רצועת ראש',
        description: 'הוסף רצועת ראש עם עלה ופרטים אחרונים',
        prompt: 'How to draw Naruto full body step 5 of 5: Add leaf village headband and final details. Complete Naruto drawing. Simple black line art on white background, educational tutorial.',
      },
    ],
  },
  {
    id: 'pikachu-body',
    title: "פיקאצ'ו גוף מלא",
    description: "פיקאצ'ו כולו",
    stage: 'fullbody',
    emoji: '⚡',
    steps: [
      {
        number: 1,
        title: 'גוף עגול',
        description: 'צייר גוף עגול גדול עם רגליים קצרות',
        prompt: "How to draw Pikachu full body step 1 of 4: Draw Pikachu's round chubby body with short stubby legs. Simple black line art on white background, Pokemon educational tutorial.",
      },
      {
        number: 2,
        title: 'ראש ואוזניים',
        description: 'הוסף ראש עגול עם אוזניים מחודדות שחורות',
        prompt: "How to draw Pikachu full body step 2 of 4: Add round head with two tall pointed ears with black tips. Simple black line art on white background, Pokemon educational tutorial.",
      },
      {
        number: 3,
        title: 'ידיים וזנב',
        description: 'הוסף ידיים קצרות וזנב ברקים',
        prompt: "How to draw Pikachu full body step 3 of 4: Add short arms and lightning bolt shaped tail. Simple black line art on white background, Pokemon educational tutorial.",
      },
      {
        number: 4,
        title: 'פנים ופרטים',
        description: 'הוסף עיניים, פה, לחיים אדומות ופסים חומים',
        prompt: "How to draw Pikachu full body step 4 of 4: Add face with large eyes, happy mouth, red cheek circles and brown back stripes. Complete Pikachu. Simple black line art on white background, educational tutorial.",
      },
    ],
  },

  // ── ADVANCED ──
  {
    id: 'fighting-pose',
    title: 'תנוחת לחימה',
    description: 'דמות אנימה בתנוחת קרב',
    stage: 'advanced',
    emoji: '⚔️',
    steps: [
      {
        number: 1,
        title: 'שלד הפוזה',
        description: 'צייר שלד דינמי נטוי קדימה עם רגל מאחורה',
        prompt: 'How to draw anime fighting pose step 1 of 5: Dynamic skeleton figure leaning forward in battle stance, one leg back, arms raised. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 2,
        title: 'נפח הגוף',
        description: 'הוסף נפח לגוף עם שרירים',
        prompt: 'How to draw anime fighting pose step 2 of 5: Add muscular body volume over fighting skeleton. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 3,
        title: 'ידיים בפוזה',
        description: 'אגרוף אחד קדימה ואחד מגן',
        prompt: 'How to draw anime fighting pose step 3 of 5: One fist punching forward, one arm guarding, with action lines around fists. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 4,
        title: 'פנים נחושות',
        description: 'הוסף ביטוי כעס ונחישות',
        prompt: 'How to draw anime fighting pose step 4 of 5: Add determined angry face with fierce eyes and gritted teeth. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 5,
        title: 'קווי תנועה',
        description: 'הוסף קווי פעולה ואנרגיה',
        prompt: 'How to draw anime fighting pose step 5 of 5: Add speed lines and energy effects around the fighter. Complete battle pose. Simple black line art on white background, shonen manga tutorial.',
      },
    ],
  },
  {
    id: 'running-jump',
    title: 'ריצה וקפיצה',
    description: 'דמות רצה וקופצת באוויר',
    stage: 'advanced',
    emoji: '💨',
    steps: [
      {
        number: 1,
        title: 'שלד הקפיצה',
        description: 'צייר שלד באוויר נטוי קדימה',
        prompt: 'How to draw anime jumping step 1 of 4: Skeleton figure mid-jump, body leaning forward dynamically, legs bent back. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 2,
        title: 'נפח הגוף',
        description: 'הוסף נפח לגוף הקופץ',
        prompt: 'How to draw anime jumping step 2 of 4: Add body volume to jumping figure showing movement and weight. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 3,
        title: 'שיער ובגדים מתנפנפים',
        description: 'שיער ובגדים מתנפנפים לאחור',
        prompt: 'How to draw anime jumping step 3 of 4: Hair and clothing flowing behind the jumping character showing speed. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 4,
        title: 'קווי מהירות',
        description: 'הוסף קווי מהירות ואבק לתחושת תנועה',
        prompt: 'How to draw anime jumping step 4 of 4: Add speed lines and dust clouds at feet. Complete dynamic jumping character. Simple black line art on white background, shonen manga tutorial.',
      },
    ],
  },
  {
    id: 'two-characters',
    title: 'שתי דמויות יחד',
    description: 'שתי דמויות אנימה זו לצד זו',
    stage: 'advanced',
    emoji: '👥',
    steps: [
      {
        number: 1,
        title: 'שני שלדים',
        description: 'צייר שני שלדים זה לצד זה בגדלים שונים',
        prompt: 'How to draw two anime characters step 1 of 5: Two skeleton figures side by side at slightly different heights. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 2,
        title: 'נפח שתי הדמויות',
        description: 'הוסף נפח לשתי הדמויות',
        prompt: 'How to draw two anime characters step 2 of 5: Add body volume to both figures with different body types. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 3,
        title: 'פנים שונות',
        description: 'פרצוף ושיער שונה לכל דמות',
        prompt: 'How to draw two anime characters step 3 of 5: Different face and hair style for each character. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 4,
        title: 'בגדים שונים',
        description: 'בגדים שמראים את אישיות כל דמות',
        prompt: 'How to draw two anime characters step 4 of 5: Different clothing reflecting each character\'s personality. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 5,
        title: 'אינטראקציה',
        description: 'הדמויות מסתכלות אחת על השנייה',
        prompt: 'How to draw two anime characters step 5 of 5: Characters interacting, looking at each other or standing back to back. Complete two-character scene. Simple black line art on white background, shonen manga tutorial.',
      },
    ],
  },
  {
    id: 'battle-scene',
    title: 'סצנת קרב',
    description: 'שתי דמויות נלחמות',
    stage: 'advanced',
    emoji: '💥',
    steps: [
      {
        number: 1,
        title: 'שני לוחמים',
        description: 'שני שלדים מולם אחד לשני בתנוחות לחימה',
        prompt: 'How to draw battle scene step 1 of 5: Two skeleton figures facing each other in fighting stances. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 2,
        title: 'גוף הלוחמים',
        description: 'הוסף נפח עם שרירים ועוצמה',
        prompt: 'How to draw battle scene step 2 of 5: Add muscular volume to both fighters. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 3,
        title: 'ידיים תוקפות',
        description: 'אגרוף מול הגנה בין הדמויות',
        prompt: 'How to draw battle scene step 3 of 5: One character punching while the other blocks, hands clashing. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 4,
        title: 'ביטויי קרב',
        description: 'הוסף פנים עם ביטויי לחימה לשתי הדמויות',
        prompt: 'How to draw battle scene step 4 of 5: Intense battle expressions on both fighters. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        number: 5,
        title: 'אפקטים ואנרגיה',
        description: 'פיצוץ, קווי פעולה ואנרגיה בין הדמויות',
        prompt: 'How to draw battle scene step 5 of 5: Clash explosion, speed lines and energy bursts between fighters. Epic battle scene. Simple black line art on white background, shonen manga tutorial.',
      },
    ],
  },
];
