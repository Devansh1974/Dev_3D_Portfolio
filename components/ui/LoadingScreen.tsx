'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'done'>('loading');

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.random() * 12;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setPhase('done');
            setTimeout(onComplete, 600);
          }, 300);
          return 100;
        }
        return next;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black"
        >
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(rgba(68,68,255,0.3) 1px, transparent 1px),
                linear-gradient(90deg, rgba(68,68,255,0.3) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
            }}
          />

          {/* Center content */}
          <div className="relative z-10 flex flex-col items-center gap-8">
            {/* Logo mark */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="w-16 h-16 rounded-full border-2 border-transparent"
              style={{
                background: 'conic-gradient(from 0deg, #4444ff, #8844ff, #00ffcc, #4444ff)',
                padding: '2px',
              }}
            >
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                <span className="text-xl font-bold gradient-text">DS</span>
              </div>
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <h1 className="text-2xl font-bold tracking-widest text-white uppercase">
                Devansh Singh
              </h1>
              <p className="text-sm text-gray-500 tracking-widest mt-1">
                FULL STACK DEVELOPER
              </p>
            </motion.div>

            {/* Progress bar */}
            <div className="w-64 flex flex-col gap-2">
              <div className="w-full h-px bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full loading-bar rounded-full"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-600">
                <span>Initializing 3D Engine</span>
                <span>{Math.round(progress)}%</span>
              </div>
            </div>

            {/* Loading text */}
            <motion.p
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-xs text-gray-700 tracking-widest uppercase"
            >
              {progress < 30
                ? 'Loading physics engine...'
                : progress < 60
                ? 'Building 3D scene...'
                : progress < 90
                ? 'Compiling shaders...'
                : 'Almost ready...'}
            </motion.p>
          </div>

          {/* Corner decorations */}
          <div className="absolute top-6 left-6 w-8 h-8 border-l-2 border-t-2 border-indigo-600 opacity-50" />
          <div className="absolute top-6 right-6 w-8 h-8 border-r-2 border-t-2 border-indigo-600 opacity-50" />
          <div className="absolute bottom-6 left-6 w-8 h-8 border-l-2 border-b-2 border-indigo-600 opacity-50" />
          <div className="absolute bottom-6 right-6 w-8 h-8 border-r-2 border-b-2 border-indigo-600 opacity-50" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
