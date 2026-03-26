import type { Topic } from './types';

const topicContext: Record<Topic, string> = {
  music:
    'Ed Sheeran, Eminem, Tupac, Justin Timberlake, singing, rap, guitar, concert, lyrics, beat, melody, microphone, stage, album, song',
  football:
    'soccer, Messi, Ronaldo, goals, dribbling, teams, World Cup, stadium, referee, penalty, header, goalkeeper, midfielder, striker',
  art:
    'drawing, painting, colors, brushes, sketching, canvas, creativity, pencil, watercolor, portrait, landscape, artist, palette',
};

export function buildFlashcardsPrompt(topic: Topic): string {
  return `You are a fun English teacher for a child named Peleg who is 8 years old, speaks Hebrew natively, and has intermediate English. He loves ${topic}.

Generate exactly 5 vocabulary words related to: ${topicContext[topic]}.

Return ONLY valid JSON with no markdown formatting, no code blocks, no explanation - just the raw JSON object:
{"words":[{"english":"guitar","hebrew":"גיטרה","emoji":"🎸","example":"Ed Sheeran plays the guitar."}]}

Rules:
- Words must be appropriate for a 6-10 year old intermediate English learner
- Hebrew translations must be accurate, natural modern Israeli Hebrew
- Each word needs a relevant fun emoji
- Example sentences must be short (max 8 words) using names/things Peleg knows (Ed Sheeran, Eminem, Messi, Ronaldo etc.)
- Mix nouns, verbs, and adjectives
- Make it exciting and relevant to what Peleg loves`;
}

export function buildSentenceBuilderPrompt(topic: Topic): string {
  return `You are a fun English teacher for a child named Peleg who is 8 years old, speaks Hebrew natively, and has intermediate English. He loves ${topic}.

Create exactly 5 sentence-unscrambling exercises about ${topic} (${topicContext[topic]}).

Return ONLY valid JSON with no markdown formatting, no code blocks, no explanation - just the raw JSON object:
{"questions":[{"correctOrder":["Ed","Sheeran","sings","beautiful","songs"],"scrambledWords":["sings","Ed","songs","beautiful","Sheeran"],"hebrewHint":"אד שירן שר שירים יפים"}]}

Rules:
- Sentences must be 4-6 words long
- Use simple present tense
- Use names Peleg knows: Ed Sheeran, Eminem, Messi, Ronaldo, Tupac, Justin Timberlake
- hebrewHint is a direct natural Hebrew translation
- scrambledWords must contain the exact same words as correctOrder but shuffled differently`;
}

export function buildFillInBlankPrompt(topic: Topic): string {
  return `You are a fun English teacher for a child named Peleg who is 8 years old, speaks Hebrew natively, and has intermediate English. He loves ${topic}.

Create exactly 5 fill-in-the-blank exercises about ${topic} (${topicContext[topic]}).

Return ONLY valid JSON with no markdown formatting, no code blocks, no explanation - just the raw JSON object:
{"questions":[{"sentence":"Messi kicks the ___.","blank":"ball","options":["ball","bat","net","drum"],"hebrewHint":"מסי בועט ב..."}]}

Rules:
- Sentences must be simple and topic-related
- Provide exactly 4 options, one of which is the correct blank
- Wrong options should be plausible but clearly incorrect in context
- hebrewHint is a Hebrew translation with "..." where the blank is
- Keep sentences short and fun`;
}

export function buildTranslationPrompt(topic: Topic): string {
  return `You are a fun English teacher for a child named Peleg who is 8 years old, speaks Hebrew natively, and has intermediate English. He loves ${topic}.

Create exactly 5 Hebrew-to-English translation exercises about ${topic} (${topicContext[topic]}).

Return ONLY valid JSON with no markdown formatting, no code blocks, no explanation - just the raw JSON object:
{"questions":[{"hebrewSentence":"אד שירן הוא זמר מפורסם.","correctEnglish":"Ed Sheeran is a famous singer.","options":["Ed Sheeran is a famous singer.","Ed Sheeran is a good dancer.","Ed Sheeran plays football.","Ed Sheeran has a big guitar."]}]}

Rules:
- Hebrew sentences must be natural modern Israeli Hebrew at a native child's level
- English sentences must be simple (max 10 words)
- Provide exactly 4 options including the correct one
- Wrong options should be plausible but clearly different in meaning
- Reference things Peleg loves: music artists, football players, art activities`;
}
