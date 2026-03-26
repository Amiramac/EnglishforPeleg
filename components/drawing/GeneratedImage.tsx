'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface GeneratedImageProps {
  prompt: string;
  cacheKey: string;
  alt: string;
}

export default function GeneratedImage({ prompt, cacheKey, alt }: GeneratedImageProps) {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check session cache first
    const cached = sessionStorage.getItem(`drawing-${cacheKey}`);
    if (cached) {
      setImageSrc(cached);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    fetch('/api/drawing/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        const src = `data:${data.mimeType};base64,${data.imageBase64}`;
        sessionStorage.setItem(`drawing-${cacheKey}`, src);
        setImageSrc(src);
      })
      .catch((err) => {
        setError(err.message ?? 'שגיאה ביצירת התמונה');
      })
      .finally(() => setLoading(false));
  }, [prompt, cacheKey]);

  if (loading) {
    return (
      <div className="w-full aspect-square bg-gray-100 rounded-2xl flex flex-col items-center justify-center gap-3">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className="w-10 h-10 border-4 border-pink-400 border-t-transparent rounded-full"
        />
        <p className="text-gray-500 text-sm font-heebo">מייצר תמונה...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full aspect-square bg-red-50 rounded-2xl flex flex-col items-center justify-center gap-2 p-4">
        <span className="text-3xl">⚠️</span>
        <p className="text-red-600 text-sm text-center font-heebo">{error}</p>
      </div>
    );
  }

  return (
    <motion.img
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      src={imageSrc!}
      alt={alt}
      className="w-full rounded-2xl border-2 border-gray-200 shadow-md bg-white"
    />
  );
}
