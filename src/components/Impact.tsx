import { motion, useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { Leaf, Droplets, Wind, TrendingUp } from 'lucide-react';

function Counter({ value, suffix = "", duration = 2 }: { value: number, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const totalMiliseconds = duration * 1000;
      const incrementTime = totalMiliseconds / end;

      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Impact() {
  return (
    <section id="impact" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-basi-green font-bold uppercase tracking-widest text-sm mb-4 block"
            >
              Our Impact
            </motion.span>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-8">
              Driving Change <br />
              <span className="text-basi-green italic">By The Numbers</span>
            </h2>
            <p className="text-xl text-white/60 leading-relaxed mb-12">
              We are not just moving people; we are moving the needle on climate change. 
              Our electric buses are powered by Kenya's highly renewable grid.
            </p>

            <div className="glass p-8 rounded-[40px] border-basi-green/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-basi-green/5 blur-3xl rounded-full" />
              <div className="flex items-center gap-6 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-basi-green/20 flex items-center justify-center">
                  <Leaf className="w-8 h-8 text-basi-green" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold">92% Renewable</h4>
                  <p className="text-sm text-white/40">Energy usage in Kenya</p>
                </div>
              </div>
              <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: "92%" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-basi-green to-basi-neon shadow-[0_0_20px_rgba(15,157,88,0.5)]"
                />
              </div>
              <p className="mt-4 text-xs text-white/30 italic">
                *Data based on current Kenyan national grid statistics.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              { label: "CO₂ Reduced", val: 5000, suffix: "T+", icon: Wind },
              { label: "Fuel Saved", val: 1200, suffix: "kL", icon: Droplets },
              { label: "Clean Kilometers", val: 850, suffix: "k+", icon: TrendingUp },
              { label: "Active Buses", val: 150, suffix: "+", icon: Leaf },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass p-8 rounded-[40px] flex flex-col items-center text-center group hover:border-basi-green/30 transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-basi-green/10 transition-colors">
                  <stat.icon className="w-6 h-6 text-basi-green" />
                </div>
                <h3 className="text-4xl font-display font-bold mb-2">
                  <Counter value={stat.val} suffix={stat.suffix} />
                </h3>
                <p className="text-xs text-white/40 uppercase tracking-widest font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
