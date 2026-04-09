import { motion } from 'motion/react';
import { Linkedin, Twitter } from 'lucide-react';

const TEAM = [
  {
    name: "Jonathan Green",
    role: "CEO & Co-Founder",
    image: "https://picsum.photos/seed/jonathan/400/400",
    bio: "Visionary leader with 15+ years in sustainable energy and tech."
  },
  {
    name: "Jit Bhattacharya",
    role: "CTO & Co-Founder",
    image: "https://picsum.photos/seed/jit/400/400",
    bio: "Expert in EV battery technology and charging infrastructure."
  },
  {
    name: "Amara Okoro",
    role: "Head of Operations",
    image: "https://picsum.photos/seed/amara/400/400",
    bio: "Scaling logistics and fleet management across East Africa."
  }
];

export default function Team() {
  return (
    <section id="team" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-basi-green font-bold uppercase tracking-widest text-sm mb-4 block"
          >
            The Visionaries
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter">
            Meet Our <span className="text-basi-green italic">Leadership</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TEAM.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative glass p-6 rounded-[40px] border-white/5 hover:border-basi-green/20 transition-all duration-500"
            >
              <div className="aspect-square rounded-[30px] overflow-hidden mb-8 relative">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-basi-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6 gap-4">
                  <a href="#" className="p-3 glass rounded-full hover:bg-basi-green transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" className="p-3 glass rounded-full hover:bg-basi-green transition-colors">
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-display font-bold mb-1 group-hover:text-basi-green transition-colors">{member.name}</h3>
                <p className="text-basi-green text-sm font-bold uppercase tracking-widest mb-4">{member.role}</p>
                <p className="text-white/40 text-sm leading-relaxed">{member.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
