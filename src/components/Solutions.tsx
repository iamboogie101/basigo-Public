import { motion } from 'motion/react';
import { Bus, CreditCard, BatteryCharging, Zap } from 'lucide-react';

const SOLUTIONS = [
  {
    title: "Electric Buses",
    desc: "Clean, efficient, and specifically engineered for African road conditions and urban environments.",
    icon: Bus,
    color: "basi-green",
    features: ["Zero Emissions", "Low Noise", "High Capacity"]
  },
  {
    title: "Pay-As-You-Drive",
    desc: "Our innovative financing model removes the high upfront cost barrier, making EVs accessible to all operators.",
    icon: CreditCard,
    color: "basi-neon",
    features: ["No Upfront Cost", "Flexible Payments", "Inclusive"]
  },
  {
    title: "Charging Network",
    desc: "A reliable and scalable EV charging infrastructure designed to keep fleets moving 24/7.",
    icon: BatteryCharging,
    color: "basi-green",
    features: ["Fast Charging", "Grid Optimized", "Smart Monitoring"]
  }
];

export default function Solutions() {
  return (
    <section id="solutions" className="py-24 px-6 bg-basi-charcoal/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-basi-green font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            Our Ecosystem
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold tracking-tighter"
          >
            Integrated <span className="text-basi-green italic">E-Mobility</span> Solutions
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SOLUTIONS.map((solution, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative glass p-10 rounded-[40px] border-white/5 hover:border-basi-green/30 transition-all duration-500"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-basi-green/5 blur-3xl rounded-full group-hover:bg-basi-green/10 transition-all" />
              
              <div className="w-16 h-16 rounded-3xl bg-basi-green/10 flex items-center justify-center mb-8 group-hover:bg-basi-green group-hover:shadow-[0_0_30px_rgba(15,157,88,0.4)] transition-all duration-500">
                <solution.icon className="w-8 h-8 text-basi-green group-hover:text-white transition-colors" />
              </div>

              <h3 className="text-2xl font-display font-bold mb-4 group-hover:text-basi-green transition-colors">
                {solution.title}
              </h3>
              
              <p className="text-white/50 leading-relaxed mb-8 group-hover:text-white/70 transition-colors">
                {solution.desc}
              </p>

              <div className="space-y-3">
                {solution.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-white/40 group-hover:text-white/60 transition-colors">
                    <Zap className="w-3 h-3 text-basi-green" />
                    {feature}
                  </div>
                ))}
              </div>

              <motion.button
                whileHover={{ x: 5 }}
                className="mt-10 flex items-center gap-2 text-basi-green font-bold text-sm uppercase tracking-widest"
              >
                Learn More <div className="w-8 h-[1px] bg-basi-green" />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
