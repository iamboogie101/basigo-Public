import { motion } from 'motion/react';

const PARTNERS = [
  { name: "CFAO Mobility", logo: "https://picsum.photos/seed/cfao/200/100" },
  { name: "Kenya Power", logo: "https://picsum.photos/seed/kplc/200/100" },
  { name: "Toyota Tsusho", logo: "https://picsum.photos/seed/toyota/200/100" },
  { name: "Nairobi City", logo: "https://picsum.photos/seed/nairobi/200/100" },
  { name: "Clean Energy Fund", logo: "https://picsum.photos/seed/fund/200/100" },
];

export default function Partners() {
  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.02] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <span className="text-white/30 text-xs font-bold uppercase tracking-[0.4em]">Trusted By Industry Leaders</span>
      </div>
      
      <div className="flex relative">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex gap-20 items-center shrink-0 px-10"
        >
          {[...PARTNERS, ...PARTNERS].map((partner, i) => (
            <div key={i} className="group grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer">
              <img 
                src={partner.logo} 
                alt={partner.name} 
                className="h-12 md:h-16 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
