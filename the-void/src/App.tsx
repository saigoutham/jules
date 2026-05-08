import { useState } from 'react';
import { Implosion } from './components/Implosion';
import { DodgingButton } from './components/Button';
import { motion, useScroll, useTransform } from 'framer-motion';

function App() {
  const [imploded, setImploded] = useState(false);
  const { scrollY } = useScroll();

  // Parallax calculations
  const yHero = useTransform(scrollY, [0, 1000], [0, 300]);
  const ySection1 = useTransform(scrollY, [0, 1500], [0, 150]);
  const ySection2 = useTransform(scrollY, [1000, 2500], [0, 200]);

  if (imploded) {
    return <Implosion />;
  }

  return (
    <div className="relative w-full overflow-x-hidden bg-white text-black selection:bg-black selection:text-white">
      {/* Interactive Button overlayed globally */}
      <DodgingButton onImplode={() => setImploded(true)} />

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-4 overflow-hidden bg-white py-32">
        <motion.div style={{ y: yHero }} className="z-10 text-center max-w-5xl mx-auto mt-16">
          <h1 className="text-6xl sm:text-8xl md:text-9xl font-extrabold tracking-tighter leading-[0.9]">
            The most advanced<br/>nothing we've<br/>ever created.
          </h1>
        </motion.div>
      </section>

      {/* Section 1 */}
      <section className="relative flex items-center justify-center min-h-screen px-4 py-48 bg-[#f9f9f9]">
        <motion.div style={{ y: ySection1 }} className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl sm:text-7xl font-bold tracking-tight text-neutral-800 leading-tight">
            Simplicity isn't just an aesthetic.<br/>
            It's an <span className="italic text-black font-extrabold">absence</span>.
          </h2>
        </motion.div>
      </section>

      {/* Interlude */}
      <section className="relative w-full h-[70vh] bg-[#eeeeee] overflow-hidden flex items-center justify-center">
         {/* Abstract geometric monolith representing emptiness/void using pure CSS */}
         <div className="absolute inset-0 bg-white"></div>
         <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5 mix-blend-multiply"></div>
         <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="w-1/3 h-full bg-black shadow-2xl relative z-10"
         >
            <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent pointer-events-none"></div>
         </motion.div>
      </section>

      {/* Section 2 */}
      <section className="relative flex items-center justify-center min-h-screen px-4 py-48 bg-white">
        <motion.div style={{ y: ySection2 }} className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl sm:text-7xl font-bold tracking-tighter leading-[1.1]">
            We removed the features.<br/>
            We removed the distractions.<br/>
            <span className="text-neutral-400">We removed everything.</span>
          </h2>
        </motion.div>
      </section>

      {/* Section 3 */}
      <section className="relative flex flex-col items-center justify-center min-h-screen px-4 py-48 bg-[#f9f9f9]">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-black mb-12">
            Leaving only the button.
          </h2>

          {/* Static representation of the button - to contrast with the moving one */}
          <div className="inline-flex items-center justify-center px-6 py-3 font-bold text-white bg-black rounded-full opacity-30 select-none pointer-events-none w-[140px] h-[50px]">
            <span className="material-symbols-outlined mr-2 !text-[20px]">
              smile
            </span>
            The Button
          </div>
          <p className="mt-8 text-sm text-neutral-500 font-semibold uppercase tracking-widest">
            (Good luck catching the real one)
          </p>
        </div>
      </section>

    </div>
  );
}

export default App;
