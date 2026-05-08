import { useState, useRef } from 'react';
import { Implosion } from './components/Implosion';
import { DodgingButton } from './components/Button';
import { motion, useScroll, useTransform } from 'framer-motion';

function App() {
  const [imploded, setImploded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress for parallax effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Parallax calculations using useTransform
  const yHeroText = useTransform(scrollYProgress, [0, 0.2], [0, 200]);
  const opacityHeroText = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  const ySection2 = useTransform(scrollYProgress, [0.1, 0.4], [100, -50]);

  const scaleMonolith = useTransform(scrollYProgress, [0.3, 0.6], [0.8, 1.1]);
  const yMonolith = useTransform(scrollYProgress, [0.3, 0.6], [100, -100]);

  const ySection4 = useTransform(scrollYProgress, [0.5, 0.8], [150, -50]);
  const opacitySection4 = useTransform(scrollYProgress, [0.6, 0.8], [0, 1]);

  if (imploded) {
    return <Implosion />;
  }

  return (
    <div ref={containerRef} className="relative w-full bg-white text-black selection:bg-black selection:text-white font-inter overflow-hidden">
      {/* Interactive Button overlayed globally */}
      <DodgingButton onImplode={() => setImploded(true)} />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference pointer-events-none">
        <div className="flex justify-between items-center w-full px-8 h-20 max-w-[1440px] mx-auto">
          <span className="text-xl font-bold tracking-tighter text-white">THE VOID</span>
        </div>
      </header>

      {/* Section 1: Hero */}
      <section className="relative min-h-screen w-full flex flex-col items-center justify-center text-center px-8 pt-40 pb-40">
        <motion.div
          style={{ y: yHeroText, opacity: opacityHeroText }}
          className="max-w-5xl mx-auto z-10"
        >
          <h1 className="text-[clamp(4rem,10vw,140px)] font-[900] leading-[0.9] tracking-[-0.05em] text-black mb-16 will-change-transform">
            The most advanced<br/>nothing we've<br/>ever created.
          </h1>
        </motion.div>
      </section>

      {/* Section 2: Simplicity Aesthetic */}
      <section className="relative w-full bg-[#f5f5f7] py-40 px-8 border-b border-[#e5e5ea] overflow-hidden">
        <motion.div
          style={{ y: ySection2 }}
          className="max-w-4xl mx-auto text-center"
        >
          <p className="text-[clamp(2.5rem,6vw,80px)] font-[800] leading-[1.05] tracking-[-0.04em] text-black">
            Simplicity isn't just an aesthetic.<br/>It's an absence.
          </p>
          <div className="mt-16 h-1 w-16 bg-black mx-auto"></div>
        </motion.div>
      </section>

      {/* Section 3: Interlude (Monolith) */}
      <section className="relative w-full bg-white py-40 overflow-hidden flex items-center justify-center min-h-[80vh]">
        <motion.div
          style={{ scale: scaleMonolith, y: yMonolith }}
          className="w-full max-w-screen-2xl mx-auto px-8"
        >
          <div className="relative aspect-[21/9] bg-black flex items-center justify-center overflow-hidden rounded-sm shadow-2xl">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent mix-blend-overlay"></div>
            {/* The Monolith Placeholder - Pure geometric darkness */}
            <div className="absolute inset-0 bg-black">
              <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none"></div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Section 4: Pure White - The Removal */}
      <section className="relative w-full bg-white py-[200px] px-8 overflow-hidden flex items-center justify-center min-h-screen">
        <motion.div
          style={{ y: ySection4, opacity: opacitySection4 }}
          className="max-w-5xl mx-auto text-center"
        >
          <h2 className="text-[clamp(3rem,8vw,100px)] font-[800] leading-[1] tracking-[-0.04em] text-black">
            We removed the features. <br className="hidden md:block"/>
            We removed the distractions. <br className="hidden md:block"/>
            We removed everything.
          </h2>
        </motion.div>
      </section>

      {/* Section 5: Final Section */}
      <section className="relative w-full bg-[#f5f5f7] py-40 px-8 flex flex-col items-center justify-center min-h-[70vh]">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-[clamp(2rem,5vw,60px)] font-[700] leading-[1.1] tracking-[-0.03em] text-black mb-16">
            Leaving only the button.
          </h3>
          <div className="mt-12 opacity-20 pointer-events-none flex justify-center">
            <div className="bg-black text-white text-[18px] font-[600] tracking-[0.02em] px-12 py-5 rounded-full flex items-center justify-center gap-3">
              The Button
              <span className="material-symbols-outlined text-[20px]">sentiment_satisfied</span>
            </div>
          </div>
        </div>
      </section>

      {/* Spacer so we can scroll past the end to trigger the last effects */}
      <div className="h-32"></div>
    </div>
  );
}

export default App;
