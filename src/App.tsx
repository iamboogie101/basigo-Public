/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Solutions from './components/Solutions';
import Impact from './components/Impact';
import Partners from './components/Partners';
import Team from './components/Team';
import Footer from './components/Footer';
import { motion, useScroll, useSpring, useMotionValue } from 'motion/react';
import { useEffect } from 'react';

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Cursor Glow Effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="relative min-h-screen overflow-x-hidden selection:bg-basi-green selection:text-white">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-basi-green z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Cursor Glow */}
      <motion.div
        className="fixed top-0 left-0 w-[400px] h-[400px] bg-basi-green/10 rounded-full blur-[100px] pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{ x: mouseX, y: mouseY }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <Partners />
        <About />
        <Solutions />
        <Impact />
        <Team />
      </main>

      <Footer />

      {/* Global Noise Texture */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] z-[9998] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
