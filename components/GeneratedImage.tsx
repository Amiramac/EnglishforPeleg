'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface Props {
  prompt: string;
  cacheKey: string;
  alt: string;
}

export default function GeneratedImage({ prompt, cacheKey, alt }: Props) {
  const [src, setSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cached = sessionStorage.getItem(`img-${cacheKey}`);
    if (cached) { setSrc(cached); setLoading(false); return; }

    setLoading(true);
    setError(null);

    fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    })
      .then(r => r.json())
      .then(data => {
        if (data.error) throw new Error(data.error);
        const url = `data:${data.mimeType};base64,${data.imageBase64}`;
        sessionStorage.setItem(`img-${cacheKey}`, url);
        setSrc(url);
      })
      .catch(e => setError(e.message ?? 'שגיאה'))
      .finally(() => setLoading(false));
  }, [prompt, cacheKey]);

  if (loading) return (
    <div className="w-full aspect-square bg-gray-50 rounded-2xl flex flex-col items-center justify-center gap-3">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
        className="w-12 h-12 border-4 border-pink-400 border-t-transparent rounded-full"
      />
      <p className="text-gray-400 text-sm">מייצר תמונה...</p>
    </div>
  );

  if (error) return (
    <div className="w-full aspect-square bg-red-50 rounded-2xl flex flex-col items-center justify-center gap-2 p-6">
      <span className="text-4xl">⚠️</span>
      <p className="text-red-500 text-sm text-center">{error}</p>
    </div>
  );

  return (
    <motion.img
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35 }}
      src={src!}
      alt={alt}
      className="w-full rounded-2xl border border-gray-200 shadow-lg bg-white"
    />
  );
}
