import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';

export function Implosion() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Force body to black
    const originalBodyStyle = document.body.style.backgroundColor;
    document.body.style.backgroundColor = '#000000';
    document.body.style.overflow = 'hidden'; // prevent scrolling during implosion

    if (canvasRef.current) {
      const myConfetti = confetti.create(canvasRef.current, {
        resize: true,
        useWorker: true,
      });

      const duration = 5000;
      const animationEnd = Date.now() + duration;

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const colors = ['#ffffff', '#e0e0e0', '#9e9e9e', '#616161', '#424242'];

      const frame = () => {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return;
        }

        const particleCount = 50 * (timeLeft / duration);

        myConfetti({
          particleCount,
          startVelocity: 30,
          spread: 360,
          origin: {
            x: randomInRange(0.1, 0.9),
            y: Math.random() - 0.2
          },
          colors: colors,
          disableForReducedMotion: true
        });

        requestAnimationFrame(frame);
      };

      frame();
    }

    return () => {
      // Cleanup (if it were to ever unmount)
      document.body.style.backgroundColor = originalBodyStyle;
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white selection:bg-white selection:text-black">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none w-full h-full"
      />
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 text-center"
      >
        <h1 className="text-[12rem] sm:text-[20rem] font-black leading-none tracking-tighter text-white drop-shadow-[0_0_50px_rgba(255,255,255,0.3)]">
          000
        </h1>
        <p className="mt-8 text-2xl sm:text-4xl font-semibold tracking-widest uppercase text-neutral-400">
          The Void consumes all.
        </p>
      </motion.div>
    </div>
  );
}
