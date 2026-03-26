export type DrawingStage = 'faces' | 'fullbody' | 'advanced';

export interface DrawingStep {
  stepNumber: number;
  hebrewTitle: string;
  hebrewDescription: string;
  imagePrompt: string;
}

export interface DrawingTutorial {
  id: string;
  hebrewTitle: string;
  hebrewDescription: string;
  stage: DrawingStage;
  emoji: string;
  steps: DrawingStep[];
}

export const DRAWING_STAGE_CONFIG: Record<DrawingStage, { hebrewLabel: string; emoji: string; color: string; gradient: string; description: string }> = {
  faces: {
    hebrewLabel: 'פנים',
    emoji: '😊',
    color: 'bg-pink-500',
    gradient: 'from-pink-400 to-rose-500',
    description: 'לומד לצייר פנים של דמויות אנימה',
  },
  fullbody: {
    hebrewLabel: 'גוף מלא',
    emoji: '🧍',
    color: 'bg-blue-500',
    gradient: 'from-blue-400 to-indigo-500',
    description: 'לומד לצייר דמויות שלמות',
  },
  advanced: {
    hebrewLabel: 'מתקדם',
    emoji: '⚡',
    color: 'bg-orange-500',
    gradient: 'from-orange-400 to-red-500',
    description: 'תנועות, קרבות ושתי דמויות',
  },
};

export const DRAWING_TUTORIALS: DrawingTutorial[] = [
  // ────── FACES ──────
  {
    id: 'anime-face-basic',
    hebrewTitle: 'פנים אנימה בסיסיות',
    hebrewDescription: 'לומד לצייר פנים פשוטות בסגנון אנימה שונן',
    stage: 'faces',
    emoji: '🙂',
    steps: [
      {
        stepNumber: 1,
        hebrewTitle: 'עיגול הראש',
        hebrewDescription: 'צייר עיגול גדול לראש ואז קו סנטר מחודד למטה',
        imagePrompt: 'How to draw anime face step 1: Draw a large circle for the head with a pointed chin line at the bottom. Simple black line art on white background, shonen manga style, educational drawing tutorial.',
      },
      {
        stepNumber: 2,
        hebrewTitle: 'קווי עזר',
        hebrewDescription: 'צייר קו אמצע אנכי וקו עיניים אופקי על הפנים',
        imagePrompt: 'How to draw anime face step 2: Add a vertical center line and a horizontal eye guideline across the face circle. Simple black line art on white background, shonen manga style, educational drawing tutorial.',
      },
      {
        stepNumber: 3,
        hebrewTitle: 'עיניים גדולות',
        hebrewDescription: 'צייר שתי עיניים גדולות ומבריקות בסגנון אנימה',
        imagePrompt: 'How to draw anime face step 3: Draw two large sparkling shonen anime eyes on the guideline, with thick upper eyelids and shiny highlights. Simple black line art on white background, educational drawing tutorial.',
      },
      {
        stepNumber: 4,
        hebrewTitle: 'אף, פה ואוזניים',
        hebrewDescription: 'הוסף אף קטן, פה פשוט ושתי אוזניים בצדדים',
        imagePrompt: 'How to draw anime face step 4: Add a small simple nose, a mouth with a slight smile, and two ears on the sides. Simple black line art on white background, shonen manga style, educational drawing tutorial.',
      },
      {
        stepNumber: 5,
        hebrewTitle: 'שיער אנימה',
        hebrewDescription: 'הוסף שיער בסגנון אנימה עם עיכולים חדים ונועזים',
        imagePrompt: 'How to draw anime face step 5: Add spiky shonen anime hair with bold dynamic spikes framing the face. Simple black line art on white background, educational drawing tutorial, complete anime face.',
      },
    ],
  },
  {
    id: 'naruto-face',
    hebrewTitle: 'פנים נארוטו',
    hebrewDescription: 'לומד לצייר את הפנים של נארוטו אוזומאקי',
    stage: 'faces',
    emoji: '🍥',
    steps: [
      {
        stepNumber: 1,
        hebrewTitle: 'צורת הפנים',
        hebrewDescription: 'צייר פנים עגולות עם סנטר קצת מחודד',
        imagePrompt: 'How to draw Naruto face step 1: Draw a round face shape with slightly pointed chin, basic anime head outline. Simple black line art on white background, educational manga tutorial.',
      },
      {
        stepNumber: 2,
        hebrewTitle: 'עיניים כחולות',
        hebrewDescription: 'צייר עיניים גדולות עגולות כמו של נארוטו',
        imagePrompt: 'How to draw Naruto face step 2: Draw Naruto\'s characteristic round wide eyes, large anime style with defined pupils. Simple black line art on white background, educational manga tutorial.',
      },
      {
        stepNumber: 3,
        hebrewTitle: 'שלושת הפסים',
        hebrewDescription: 'צייר שלושה פסים כתומים על כל לחי - הסימן של נארוטו',
        imagePrompt: 'How to draw Naruto face step 3: Add three whisker-like marks on each cheek (Naruto\'s birthmarks), nose and simple mouth. Simple black line art on white background, educational manga tutorial.',
      },
      {
        stepNumber: 4,
        hebrewTitle: 'שיער נארוטו',
        hebrewDescription: 'צייר שיער צהוב קצר ומחודד לכל הכיוונים',
        imagePrompt: 'How to draw Naruto face step 4: Add Naruto\'s spiky blonde hair pointing in all directions with two face-framing bangs. Simple black line art on white background, complete Naruto face, educational manga tutorial.',
      },
    ],
  },
  {
    id: 'pikachu-face',
    hebrewTitle: 'פנים פיקאצ\'ו',
    hebrewDescription: 'לומד לצייר את הפרצוף החמוד של פיקאצ\'ו',
    stage: 'faces',
    emoji: '⚡',
    steps: [
      {
        stepNumber: 1,
        hebrewTitle: 'ראש עגול',
        hebrewDescription: 'צייר עיגול גדול לראש ושני אוזניים מחודדות למעלה',
        imagePrompt: 'How to draw Pikachu face step 1: Draw a large round circle head with two pointed ears on top (black tips). Simple black line art on white background, Pokemon educational drawing tutorial.',
      },
      {
        stepNumber: 2,
        hebrewTitle: 'עיניים גדולות',
        hebrewDescription: 'צייר שתי עיניים עגולות ושחורות עם נקודת אור לבנה',
        imagePrompt: 'How to draw Pikachu face step 2: Draw two large round black eyes with white highlight dots, small nose. Simple black line art on white background, Pokemon educational drawing tutorial.',
      },
      {
        stepNumber: 3,
        hebrewTitle: 'פה ולחיים',
        hebrewDescription: 'צייר פה מחייך ושני עיגולים אדומים על הלחיים',
        imagePrompt: 'How to draw Pikachu face step 3: Add Pikachu\'s happy smiling mouth and two round red cheek circles on each side. Simple black line art on white background, Pokemon educational drawing tutorial.',
      },
      {
        stepNumber: 4,
        hebrewTitle: 'פרטים סופיים',
        hebrewDescription: 'הוסף פסים חומים קטנים על הגב של האוזניים',
        imagePrompt: 'How to draw Pikachu face step 4: Add brown stripe details at the base of the ears, complete Pikachu\'s cute face. Simple black line art on white background, Pokemon educational drawing tutorial.',
      },
    ],
  },
  {
    id: 'anime-expressions',
    hebrewTitle: 'הבעות פנים',
    hebrewDescription: 'לומד לצייר רגשות שונים על פנים אנימה',
    stage: 'faces',
    emoji: '😄',
    steps: [
      {
        stepNumber: 1,
        hebrewTitle: 'פנים שמחות',
        hebrewDescription: 'צייר עיניים מחויכות בצורת קשת ופה פתוח שמח',
        imagePrompt: 'How to draw anime expressions step 1: Draw a happy anime face with curved arc-shaped eyes (squinting with happiness) and a wide open smiling mouth. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 2,
        hebrewTitle: 'פנים כועסות',
        hebrewDescription: 'צייר גבות V הפוך ועיניים קפוצות חצי לביטוי כעס',
        imagePrompt: 'How to draw anime expressions step 2: Draw an angry anime face with V-shaped furrowed eyebrows, sharp narrowed eyes and a tight frown. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 3,
        hebrewTitle: 'פנים מופתעות',
        hebrewDescription: 'צייר עיניים ופה פתוחים לגמרי לביטוי הפתעה',
        imagePrompt: 'How to draw anime expressions step 3: Draw a shocked/surprised anime face with very wide open circular eyes and an open dropped jaw mouth. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 4,
        hebrewTitle: 'פנים נחושות',
        hebrewDescription: 'צייר ביטוי נחוש כמו גיבורי אנימה לפני קרב',
        imagePrompt: 'How to draw anime expressions step 4: Draw a determined serious anime hero face with focused sharp eyes, slight frown and strong jawline, shonen battle-ready expression. Simple black line art on white background, educational tutorial.',
      },
    ],
  },

  // ────── FULL BODY ──────
  {
    id: 'anime-body-basic',
    hebrewTitle: 'דמות אנימה עומדת',
    hebrewDescription: 'לומד לצייר גוף מלא של דמות שונן עומדת',
    stage: 'fullbody',
    emoji: '🧍',
    steps: [
      {
        stepNumber: 1,
        hebrewTitle: 'מבנה השלד',
        hebrewDescription: 'צייר עיגולים וקווים פשוטים לראש, גוף, ידיים ורגליים',
        imagePrompt: 'How to draw anime full body step 1: Draw basic stick figure skeleton with circle for head, oval for torso, lines for arms and legs, basic pose guideline. Simple black line art on white background, shonen manga educational tutorial.',
      },
      {
        stepNumber: 2,
        hebrewTitle: 'נפח הגוף',
        hebrewDescription: 'הוסף נפח לגוף - תיבות לגוף וצילינדרים לידיים ורגליים',
        imagePrompt: 'How to draw anime full body step 2: Add volume to the figure with a rectangular torso, cylindrical arms and legs over the skeleton guidelines. Simple black line art on white background, shonen manga educational tutorial.',
      },
      {
        stepNumber: 3,
        hebrewTitle: 'ידיים ורגליים',
        hebrewDescription: 'צייר ידיים עם אצבעות ורגליים עם נעליים',
        imagePrompt: 'How to draw anime full body step 3: Draw anime-style hands with fingers and feet with shoes on the figure. Simple black line art on white background, shonen manga educational tutorial.',
      },
      {
        stepNumber: 4,
        hebrewTitle: 'פנים ושיער',
        hebrewDescription: 'הוסף פנים אנימה ושיער מחודד לדמות',
        imagePrompt: 'How to draw anime full body step 4: Add anime face details and spiky hair to the character. Simple black line art on white background, shonen manga educational tutorial.',
      },
      {
        stepNumber: 5,
        hebrewTitle: 'בגדים ופרטים',
        hebrewDescription: 'הוסף בגדים פשוטים ופרטים לדמות השלמה',
        imagePrompt: 'How to draw anime full body step 5: Add simple clothing like a jacket or uniform and final details to complete the standing shonen anime character. Simple black line art on white background, educational tutorial.',
      },
    ],
  },
  {
    id: 'naruto-body',
    hebrewTitle: 'נארוטו גוף מלא',
    hebrewDescription: 'לומד לצייר את נארוטו בתנוחת עמידה',
    stage: 'fullbody',
    emoji: '🍥',
    steps: [
      {
        stepNumber: 1,
        hebrewTitle: 'שלד הדמות',
        hebrewDescription: 'צייר קווי שלד לדמות נארוטו העומד',
        imagePrompt: 'How to draw Naruto full body step 1: Draw basic skeleton/stick figure guidelines for Naruto standing upright. Simple black line art on white background, Naruto manga style educational tutorial.',
      },
      {
        stepNumber: 2,
        hebrewTitle: 'גוף ואיברים',
        hebrewDescription: 'הוסף נפח לגוף, ידיים ורגליים',
        imagePrompt: 'How to draw Naruto full body step 2: Add body volume with torso, arms and legs over skeleton guidelines, proportional shonen style. Simple black line art on white background, educational tutorial.',
      },
      {
        stepNumber: 3,
        hebrewTitle: 'פנים נארוטו',
        hebrewDescription: 'הוסף פנים עם עיניים, פסים על הלחיים ושיער צהוב מחודד',
        imagePrompt: 'How to draw Naruto full body step 3: Add Naruto\'s face with wide eyes, three whisker marks on each cheek and spiky hair. Simple black line art on white background, educational tutorial.',
      },
      {
        stepNumber: 4,
        hebrewTitle: 'חליפת הסינאים הכתומה',
        hebrewDescription: 'צייר את החליפה הכתומה-שחורה המפורסמת של נארוטו',
        imagePrompt: 'How to draw Naruto full body step 4: Draw Naruto\'s iconic orange and black tracksuit with the Uzumaki swirl symbol, sandals. Simple black line art on white background, educational tutorial.',
      },
      {
        stepNumber: 5,
        hebrewTitle: 'פרטים סופיים',
        hebrewDescription: 'הוסף רצועת ראש עם עלה ופרטים אחרונים',
        imagePrompt: 'How to draw Naruto full body step 5: Add Naruto\'s leaf village headband and final details. Complete full body Naruto drawing. Simple black line art on white background, educational tutorial.',
      },
    ],
  },
  {
    id: 'pikachu-body',
    hebrewTitle: 'פיקאצ\'ו גוף מלא',
    hebrewDescription: 'לומד לצייר את פיקאצ\'ו כולו',
    stage: 'fullbody',
    emoji: '⚡',
    steps: [
      {
        stepNumber: 1,
        hebrewTitle: 'גוף עגול',
        hebrewDescription: 'צייר גוף עגול גדול ורגליים קצרות',
        imagePrompt: 'How to draw Pikachu full body step 1: Draw Pikachu\'s round chubby body shape with short stubby legs. Simple black line art on white background, Pokemon educational drawing tutorial.',
      },
      {
        stepNumber: 2,
        hebrewTitle: 'ראש ואוזניים',
        hebrewDescription: 'הוסף ראש עגול עם שתי אוזניים מחודדות שחורות',
        imagePrompt: 'How to draw Pikachu full body step 2: Add Pikachu\'s round head with two tall pointed ears with black tips on top. Simple black line art on white background, Pokemon educational drawing tutorial.',
      },
      {
        stepNumber: 3,
        hebrewTitle: 'ידיים וזנב',
        hebrewDescription: 'הוסף ידיים קצרות וזנב ברקים צהוב',
        imagePrompt: 'How to draw Pikachu full body step 3: Add Pikachu\'s short arms and the iconic lightning bolt shaped tail. Simple black line art on white background, Pokemon educational drawing tutorial.',
      },
      {
        stepNumber: 4,
        hebrewTitle: 'פנים ופרטים',
        hebrewDescription: 'הוסף עיניים, אף, פה, לחיים אדומות ופסים חומים',
        imagePrompt: 'How to draw Pikachu full body step 4: Add face with large eyes, small nose, happy mouth, red circular cheeks and brown back stripes. Complete full body Pikachu. Simple black line art on white background, educational tutorial.',
      },
    ],
  },

  // ────── ADVANCED ──────
  {
    id: 'fighting-pose',
    hebrewTitle: 'תנוחת לחימה',
    hebrewDescription: 'לומד לצייר דמות אנימה בתנוחת קרב נחושה',
    stage: 'advanced',
    emoji: '⚔️',
    steps: [
      {
        stepNumber: 1,
        hebrewTitle: 'שלד הפוזה',
        hebrewDescription: 'צייר שלד דינמי עם גוף נטוי קדימה ורגל אחת מאחורה',
        imagePrompt: 'How to draw anime fighting pose step 1: Draw a dynamic skeleton figure leaning forward in a battle stance, one leg back for power, arms raised in fighting position. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 2,
        hebrewTitle: 'נפח הגוף',
        hebrewDescription: 'הוסף נפח לגוף הנלחם עם שרירים ואיברים',
        imagePrompt: 'How to draw anime fighting pose step 2: Add muscular body volume over the fighting skeleton, showing tension and power in the pose. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 3,
        hebrewTitle: 'ידיים בפוזה',
        hebrewDescription: 'צייר ידיים בתנוחת קרב - אגרוף אחד קדימה ואחד מגן',
        imagePrompt: 'How to draw anime fighting pose step 3: Draw hands in battle position - one fist punching forward, one arm guarding. Dynamic action lines around fists. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 4,
        hebrewTitle: 'פנים נחושות',
        hebrewDescription: 'הוסף פנים עם ביטוי כעס ונחישות',
        imagePrompt: 'How to draw anime fighting pose step 4: Add a determined angry shonen face with fierce eyes and gritted teeth to the fighting character. Simple black line art on white background, educational manga tutorial.',
      },
      {
        stepNumber: 5,
        hebrewTitle: 'קווי תנועה',
        hebrewDescription: 'הוסף קווי פעולה ואנרגיה סביב הדמות הנלחמת',
        imagePrompt: 'How to draw anime fighting pose step 5: Add action lines, speed lines and energy effects around the fighting character to show power and motion. Complete battle pose. Simple black line art on white background, shonen manga tutorial.',
      },
    ],
  },
  {
    id: 'running-jump',
    hebrewTitle: 'ריצה וקפיצה',
    hebrewDescription: 'לומד לצייר דמות אנימה רצה וקופצת',
    stage: 'advanced',
    emoji: '💨',
    steps: [
      {
        stepNumber: 1,
        hebrewTitle: 'שלד הקפיצה',
        hebrewDescription: 'צייר שלד של דמות באוויר עם גוף נטוי קדימה',
        imagePrompt: 'How to draw anime running/jumping step 1: Draw a skeleton figure mid-jump in the air, body leaning forward dynamically, legs bent back. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 2,
        hebrewTitle: 'נפח הגוף',
        hebrewDescription: 'הוסף נפח לגוף הקופץ',
        imagePrompt: 'How to draw anime running/jumping step 2: Add body volume to the jumping figure showing dynamic movement and weight. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 3,
        hebrewTitle: 'שיער ובגדים מתנפנפים',
        hebrewDescription: 'צייר שיער ובגדים שמתנפנפים מהרוח בכיוון ההפוך',
        imagePrompt: 'How to draw anime running/jumping step 3: Add hair and clothing flowing behind the jumping character to show speed and wind effect. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 4,
        hebrewTitle: 'קווי מהירות',
        hebrewDescription: 'הוסף קווי מהירות ואבק ברגליים לתחושת תנועה',
        imagePrompt: 'How to draw anime running/jumping step 4: Add speed lines behind the figure and dust/energy clouds at the feet. Complete dynamic jumping anime character. Simple black line art on white background, shonen manga tutorial.',
      },
    ],
  },
  {
    id: 'two-characters',
    hebrewTitle: 'שתי דמויות יחד',
    hebrewDescription: 'לומד לצייר שתי דמויות אנימה זו לצד זו',
    stage: 'advanced',
    emoji: '👥',
    steps: [
      {
        stepNumber: 1,
        hebrewTitle: 'מיקום שתי הדמויות',
        hebrewDescription: 'צייר שני שלדים זה לצד זה בגדלים שונים קצת',
        imagePrompt: 'How to draw two anime characters step 1: Draw two skeleton figures standing side by side, slightly different heights, with some interaction between them. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 2,
        hebrewTitle: 'גוף שתי הדמויות',
        hebrewDescription: 'הוסף נפח לשתי הדמויות',
        imagePrompt: 'How to draw two anime characters step 2: Add body volume to both figures showing different body types/sizes for the two characters. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 3,
        hebrewTitle: 'פנים שונות',
        hebrewDescription: 'תן לכל דמות פרצוף ושיער שונה כדי להבדיל ביניהן',
        imagePrompt: 'How to draw two anime characters step 3: Give each character a different face style, hair type and expression to make them look distinct from each other. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 4,
        hebrewTitle: 'בגדים שונים',
        hebrewDescription: 'צייר לכל דמות בגדים שונים שמראים את אישיותה',
        imagePrompt: 'How to draw two anime characters step 4: Give each character different clothing and accessories that reflect their personality. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 5,
        hebrewTitle: 'אינטראקציה',
        hebrewDescription: 'הוסף אינטראקציה בין הדמויות - כמו שמסתכלות אחת על השנייה',
        imagePrompt: 'How to draw two anime characters step 5: Show the two characters interacting - looking at each other, one pointing at the other, or standing back to back in hero pose. Complete two-character scene. Simple black line art on white background, shonen manga tutorial.',
      },
    ],
  },
  {
    id: 'battle-scene',
    hebrewTitle: 'סצנת קרב',
    hebrewDescription: 'לומד לצייר שתי דמויות נלחמות אחת בשנייה',
    stage: 'advanced',
    emoji: '💥',
    steps: [
      {
        stepNumber: 1,
        hebrewTitle: 'שני לוחמים',
        hebrewDescription: 'צייר שני שלדים מולם אחד לשני בתנוחות לחימה',
        imagePrompt: 'How to draw battle scene step 1: Draw two skeleton figures facing each other in fighting stances, mirror battle poses, ready to fight. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 2,
        hebrewTitle: 'גוף הלוחמים',
        hebrewDescription: 'הוסף נפח לשני הלוחמים עם שרירים ועוצמה',
        imagePrompt: 'How to draw battle scene step 2: Add muscular body volume to both fighters, showing power and tension in the battle stance. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 3,
        hebrewTitle: 'ידיים תוקפות',
        hebrewDescription: 'צייר מכה בין הדמויות - אגרוף מול הגנה',
        imagePrompt: 'How to draw battle scene step 3: Draw one character throwing a punch while the other blocks or dodges, hands clashing in the middle. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 4,
        hebrewTitle: 'ביטויי פנים',
        hebrewDescription: 'הוסף פנים עם ביטויי קרב לשתי הדמויות',
        imagePrompt: 'How to draw battle scene step 4: Add intense battle expressions to both fighters - fierce eyes, gritted teeth, determination. Simple black line art on white background, shonen manga tutorial.',
      },
      {
        stepNumber: 5,
        hebrewTitle: 'אפקטים ואנרגיה',
        hebrewDescription: 'הוסף פיצוץ, קווי פעולה ואנרגיה בין הדמויות',
        imagePrompt: 'How to draw battle scene step 5: Add clash explosion effect between the fighters, speed lines, energy bursts and dramatic action lines. Complete epic battle scene. Simple black line art on white background, shonen manga tutorial.',
      },
    ],
  },
];
