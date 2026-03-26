import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Missing prompt' }, { status: 400 });
    }

    const apiKey = process.env.GOOGLE_AI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'GOOGLE_AI_API_KEY not configured' }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash-preview-image-generation',
    });

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        // @ts-expect-error - responseModalities is a preview-only field not yet in types
        responseModalities: ['Text', 'Image'],
      },
    });

    const response = result.response;
    const parts = response.candidates?.[0]?.content?.parts ?? [];

    for (const part of parts) {
      const inlineData = (part as unknown as Record<string, unknown>).inlineData as
        | { data: string; mimeType: string }
        | undefined;
      if (inlineData) {
        return NextResponse.json({ imageBase64: inlineData.data, mimeType: inlineData.mimeType });
      }
    }

    return NextResponse.json({ error: 'No image returned from model' }, { status: 500 });
  } catch (err) {
    console.error('Drawing generate error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
