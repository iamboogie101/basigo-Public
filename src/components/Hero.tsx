import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ArrowRight, Zap, Globe, ShieldCheck } from 'lucide-react';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Energy Lines & Glow */}
      <div className="absolute inset-0 z-0 bg-energy-lines opacity-20" />
      <div className="absolute top-1/4 left-1/4 w-[40%] h-[40%] bg-basi-green/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[40%] h-[40%] bg-basi-neon/5 rounded-full blur-[120px] animate-pulse delay-1000" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            style={{ y, opacity, scale }}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-basi-green/30 text-basi-green text-xs font-bold uppercase tracking-widest mb-8"
            >
              <Zap className="w-4 h-4 fill-basi-green" />
              The Future of African Transit
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] mb-8 tracking-tighter">
              Powering Africa’s <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-basi-green to-basi-neon">
                Electric Public Transport
              </span> <br />
              Future
            </h1>
            
            <p className="text-xl text-white/60 max-w-xl mb-12 leading-relaxed">
              Clean, affordable, and scalable electric buses for modern African cities. 
              Revolutionizing mobility through innovation and sustainable energy.
            </p>
            
            <div className="flex flex-wrap gap-6">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(15, 157, 88, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-basi-green text-white font-bold rounded-2xl flex items-center gap-3 transition-all group"
              >
                Explore Solutions 
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 glass rounded-2xl font-bold flex items-center gap-3 hover:bg-white/10 transition-all"
              >
                Partner With Us
              </motion.button>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-8">
              {[
                { icon: Globe, label: "Eco-Friendly", val: "100%" },
                { icon: Zap, label: "Renewable", val: "92%" },
                { icon: ShieldCheck, label: "Reliable", val: "24/7" },
              ].map((stat, i) => ( stat &&
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex flex-col gap-1"
                >
                  <stat.icon className="w-5 h-5 text-basi-green mb-2" />
                  <span className="text-2xl font-bold">{stat.val}</span>
                  <span className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual Content (3D Bus Representation) */}
          <div className="relative h-[500px] md:h-[700px] flex items-center justify-center perspective-[1000px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="relative w-full h-full flex items-center justify-center transform-style-3d"
            >
              {/* Animated Bus Image */}
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  rotateY: [-2, 2, -2],
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="relative z-10 w-[90%] md:w-full"
              >
                <img 
                  src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2017&auto=format&fit=crop" 
                  alt="Electric Bus" 
                  className="w-full h-auto rounded-[40px] shadow-[0_40px_80px_rgba(0,0,0,0.8)] border border-white/10 grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Glass Cards */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 }}
                  className="absolute -top-10 -right-5 md:right-0 glass p-6 rounded-3xl max-w-[200px] z-20 border-basi-green/30"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-basi-green/20 rounded-lg flex items-center justify-center">
                      <Zap className="w-4 h-4 text-basi-green" />
                    </div>
                    <span className="text-xs font-bold">Fast Charging</span>
                  </div>
                  <p className="text-[10px] text-white/60">Optimized for rapid turnaround in busy cities.</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 }}
                  className="absolute -bottom-10 -left-5 md:left-0 glass p-6 rounded-3xl max-w-[200px] z-20 border-basi-neon/30"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-basi-neon/10 rounded-lg flex items-center justify-center">
                      <Globe className="w-4 h-4 text-basi-neon" />
                    </div>
                    <span className="text-xs font-bold">Zero Emissions</span>
                  </div>
                  <p className="text-[10px] text-white/60">Reducing the carbon footprint of public transit.</p>
                </motion.div>
              </motion.div>

              {/* Decorative Rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-basi-green/5 rounded-full animate-[spin_30s_linear_infinite]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] border border-basi-neon/10 rounded-full animate-[spin_20s_linear_infinite_reverse]" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
