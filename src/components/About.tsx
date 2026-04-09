import { motion } from 'motion/react';
import { MapPin, Calendar, Target } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass p-10 md:p-16 rounded-[40px] border-white/5 relative z-10 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-basi-green/10 blur-3xl rounded-full" />
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
                Revolutionizing <br />
                <span className="text-basi-green">Public Transport</span> <br />
                in Africa
              </h2>
              <p className="text-lg text-white/70 leading-relaxed mb-10">
                BasiGo is an e-mobility startup dedicated to providing cost-effective, 
                clean electric buses for African cities. We are tackling the dual challenges 
                of urban pollution and rising fuel costs through innovative technology 
                and financing.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { icon: Calendar, label: "Founded", val: "2021" },
                  { icon: MapPin, label: "Location", val: "Nairobi" },
                  { icon: Target, label: "Focus", val: "E-Mobility" },
                ].map((item, i) => (
                  <div key={i} className="flex flex-col gap-2 p-4 rounded-3xl bg-white/5 border border-white/5">
                    <item.icon className="w-5 h-5 text-basi-green" />
                    <span className="text-xs text-white/40 uppercase tracking-widest">{item.label}</span>
                    <span className="font-bold">{item.val}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Decorative background element */}
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-basi-green/20 blur-[100px] -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-basi-green font-bold uppercase tracking-widest text-sm">Our Mission</span>
              <h3 className="text-3xl font-display font-bold">Scaling Clean Energy Mobility</h3>
              <p className="text-white/60 leading-relaxed">
                We believe that the future of African cities depends on sustainable transport. 
                By removing the high upfront cost barriers of electric vehicles, we enable 
                bus operators to transition to clean energy seamlessly.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { title: "Sustainable Impact", desc: "Reducing carbon emissions by thousands of tons annually." },
                { title: "Economic Growth", desc: "Lowering operating costs for public transport providers." },
                { title: "Tech Innovation", desc: "Advanced telematics and charging infrastructure management." }
              ].map((point, i) => (
                <div key={i} className="flex gap-6 items-start group">
                  <div className="w-12 h-12 rounded-2xl bg-basi-green/10 flex items-center justify-center shrink-0 group-hover:bg-basi-green transition-colors duration-500">
                    <div className="w-2 h-2 rounded-full bg-basi-green group-hover:bg-white" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1 group-hover:text-basi-green transition-colors">{point.title}</h4>
                    <p className="text-sm text-white/40">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
