import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';
import {
  buildFlashcardsPrompt,
  buildSentenceBuilderPrompt,
  buildFillInBlankPrompt,
  buildTranslationPrompt,
} from '@/lib/prompts';
import type { ExerciseType, Topic } from '@/lib/types';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { exerciseType, topic } = body as { exerciseType: ExerciseType; topic: Topic };

    if (!exerciseType || !topic) {
      return NextResponse.json({ error: 'Missing exerciseType or topic' }, { status: 400 });
    }

    const promptMap: Record<ExerciseType, (t: Topic) => string> = {
      flashcards: buildFlashcardsPrompt,
      'sentence-builder': buildSentenceBuilderPrompt,
      'fill-in-blank': buildFillInBlankPrompt,
      translation: buildTranslationPrompt,
    };

    const promptFn = promptMap[exerciseType];
    if (!promptFn) {
      return NextResponse.json({ error: 'Unknown exercise type' }, { status: 400 });
    }

    const prompt = promptFn(topic);

    const message = await client.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = message.content[0].type === 'text' ? message.content[0].text : '';

    // Strip any accidental markdown code blocks
    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const data = JSON.parse(cleaned);

    return NextResponse.json({ data });
  } catch (err) {
    console.error('Generate API error:', err);
    return NextResponse.json({ error: 'Failed to generate exercise' }, { status: 500 });
  }
}
