/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function App() {
  const navItems = ["HOME", "PROJECT", "ABOUT", "CONTACT"];

  return (
    <div className="min-h-screen selection:bg-ink selection:text-bg">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full p-8 flex justify-between items-start z-50 pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-bold text-sm tracking-tighter pointer-events-auto"
        >
          RODEL <span className="font-normal opacity-50">DEV</span>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col items-end gap-1 pointer-events-auto"
        >
          {navItems.map((item, i) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-[10px] font-bold tracking-widest hover:opacity-50 transition-opacity flex items-center gap-1"
            >
              {i === 0 && <span className="text-[8px]">▶</span>}
              {item}
            </a>
          ))}
        </motion.div>
      </nav>

      <main className="pt-32 px-8 pb-20 max-w-7xl mx-auto">
        {/* Hero Section */}
        <section className="relative">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center text-center"
          >
            <div className="relative inline-block">
              <h1 className="font-serif text-[12vw] md:text-[10vw] leading-[0.85] tracking-tighter uppercase flex flex-wrap justify-center items-center gap-x-4">
                <span>CREA</span>
                <motion.div 
                  initial={{ scale: 0, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.5, type: "spring" }}
                  className="w-[10vw] h-[10vw] rounded-full overflow-hidden border border-ink/10 bg-zinc-200"
                >
                  <img 
                    src="https://picsum.photos/seed/rodel/400/400" 
                    alt="Rodel" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <span>TIVE</span>
              </h1>
            </div>
            
            <h1 className="font-serif text-[12vw] md:text-[10vw] leading-[0.85] tracking-tighter uppercase mt-2">
              WEB DEVELOPER
            </h1>
            
            <div className="flex items-center justify-center gap-4 mt-2">
              <h1 className="font-serif text-[12vw] md:text-[10vw] leading-[0.85] tracking-tighter uppercase">
                PHILIPPINES
              </h1>
              <span className="font-serif text-[8vw] md:text-[6vw] leading-none opacity-40 -mt-4">
                *
              </span>
            </div>
          </motion.div>

          {/* Intro Text Block */}
          <div className="mt-32 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-start-4 md:col-span-5">
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-lg md:text-xl leading-relaxed text-ink/80 uppercase font-light tracking-tight"
              >
                IN THE <span className="font-bold text-ink">DEVELOPING</span> FROM OVER <span className="italic font-serif">FIVE YEARS</span> I TURN <span className="font-bold text-ink">IDEAS</span> INTO AMAZING PROJECTS THROUGH THE WORLD OF <span className="font-bold text-ink">CREATIVE</span> AND <span className="font-bold text-ink">INTERACTIVE</span> CODE & DESIGN <span className="text-sm opacity-40 inline-block rotate-12">※</span>
              </motion.p>
            </div>
            
            <div className="md:col-span-3 flex justify-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8, rotate: 15 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="w-48 h-64 rounded-full overflow-hidden bg-zinc-100 border border-ink/5 p-4"
              >
                <img 
                  src="https://picsum.photos/seed/creative/400/600" 
                  alt="Creative Work" 
                  className="w-full h-full object-cover rounded-full grayscale mix-blend-multiply opacity-80"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Selected Projects Section */}
        <section className="mt-64">
          <div className="flex justify-between items-end border-b border-ink/10 pb-4 mb-12">
            <h2 className="font-serif italic text-2xl">Selected Works</h2>
            <span className="text-[10px] font-bold tracking-widest uppercase opacity-50">01 — 04</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            {[1, 2, 3, 4].map((i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] overflow-hidden bg-zinc-100 relative mb-6">
                  <img 
                    src={`https://picsum.photos/seed/project${i}/800/1000`} 
                    alt={`Project ${i}`}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-ink/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-bg flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-500">
                      <ArrowUpRight className="w-6 h-6" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif text-2xl uppercase tracking-tight">Project Name {i}</h3>
                    <p className="text-xs uppercase tracking-widest opacity-50 mt-1">Web Development / UI Design</p>
                  </div>
                  <span className="font-serif italic opacity-30">2024</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Footer / Contact */}
        <footer className="mt-64 border-t border-ink/10 pt-20 pb-10">
          <div className="flex flex-col items-center text-center">
            <h2 className="font-serif text-[8vw] uppercase leading-none tracking-tighter mb-12">
              Let's build <br /> <span className="italic">something</span> great
            </h2>
            
            <a 
              href="mailto:hello@rodel.dev" 
              className="group relative inline-block text-2xl md:text-4xl font-light tracking-tight overflow-hidden"
            >
              <span className="inline-block group-hover:-translate-y-full transition-transform duration-500">hello@rodel.dev</span>
              <span className="absolute top-full left-0 inline-block group-hover:-translate-y-full transition-transform duration-500 italic font-serif">hello@rodel.dev</span>
            </a>

            <div className="mt-32 w-full flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold tracking-widest uppercase opacity-40">
              <div className="flex gap-8">
                <a href="#" className="hover:opacity-100 transition-opacity">LinkedIn</a>
                <a href="#" className="hover:opacity-100 transition-opacity">GitHub</a>
                <a href="#" className="hover:opacity-100 transition-opacity">Twitter</a>
              </div>
              <div>© 2024 RODEL — ALL RIGHTS RESERVED</div>
              <div className="flex items-center gap-2">
                MADE WITH <span className="text-xs">♥</span> IN PH
              </div>
            </div>
          </div>
        </footer>
      </main>

      {/* Decorative background element */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-[0.03]">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_var(--color-ink)_1px,_transparent_1px)] bg-[size:40px_40px]"></div>
      </div>
    </div>
  );
}
