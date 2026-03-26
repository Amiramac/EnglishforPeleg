import { NextRequest, NextResponse } from 'next/server';

// Default voice IDs - multilingual v2 model supports both Hebrew and English
const ENGLISH_VOICE_ID = process.env.ELEVENLABS_ENGLISH_VOICE_ID || '21m00Tcm4TlvDq8ikWAM';
const HEBREW_VOICE_ID = process.env.ELEVENLABS_HEBREW_VOICE_ID || 'XB0fDUnXU5powFXDhCwa';

export async function POST(req: NextRequest) {
  try {
    const { text, language } = await req.json() as { text: string; language: 'english' | 'hebrew' };

    if (!text) {
      return NextResponse.json({ error: 'Missing text' }, { status: 400 });
    }

    const apiKey = process.env.ELEVENLABS_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'TTS not configured' }, { status: 503 });
    }

    const voiceId = language === 'hebrew' ? HEBREW_VOICE_ID : ENGLISH_VOICE_ID;

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
      {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          model_id: 'eleven_multilingual_v2',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
            style: 0.3,
            use_speaker_boost: true,
          },
        }),
      }
    );

    if (!response.ok) {
      console.error('ElevenLabs error:', response.status, await response.text());
      return NextResponse.json({ error: 'TTS generation failed' }, { status: 500 });
    }

    const audioBuffer = await response.arrayBuffer();

    return new NextResponse(audioBuffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (err) {
    console.error('TTS API error:', err);
    return NextResponse.json({ error: 'TTS request failed' }, { status: 500 });
  }
}
