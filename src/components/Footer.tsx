import { motion } from 'motion/react';
import { ArrowRight, Mail, Phone, MapPin, Instagram, Twitter, Linkedin, Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="pt-24 pb-12 px-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-basi-green/5 blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto">
        {/* CTA Section */}
        <div className="glass p-12 md:p-24 rounded-[60px] border-basi-green/20 relative overflow-hidden mb-24 text-center">
          <div className="absolute inset-0 bg-energy-lines opacity-10" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <h2 className="text-4xl md:text-7xl font-display font-bold tracking-tighter mb-8">
              Ready to <span className="text-basi-green italic">Electrify</span> <br /> Your Fleet?
            </h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto mb-12">
              Join the revolution in sustainable public transport. Partner with BasiGo 
              to bring clean, affordable mobility to your city.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(15, 157, 88, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-5 bg-basi-green text-white font-bold rounded-2xl text-lg flex items-center gap-3"
              >
                Contact Us <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-5 glass rounded-2xl font-bold text-lg hover:bg-white/5 transition-all"
              >
                Become a Partner
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Footer Links */}
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-basi-green rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white fill-white" />
              </div>
              <span className="text-2xl font-display font-bold tracking-tighter">
                BASI<span className="text-basi-green">GO</span>
              </span>
            </div>
            <p className="text-white/40 max-w-sm leading-relaxed mb-8">
              Revolutionizing public transport in Africa through sustainable electric mobility 
              and innovative financing solutions.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="p-3 glass rounded-xl hover:bg-basi-green transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-8 uppercase tracking-widest text-sm text-basi-green">Quick Links</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">Our Solutions</a></li>
              <li><a href="#impact" className="hover:text-white transition-colors">Impact Report</a></li>
              <li><a href="#team" className="hover:text-white transition-colors">The Team</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 uppercase tracking-widest text-sm text-basi-green">Contact</h4>
            <ul className="space-y-4 text-white/50 text-sm">
              <li className="flex items-center gap-3"><Mail className="w-4 h-4" /> hello@basi-go.com</li>
              <li className="flex items-center gap-3"><Phone className="w-4 h-4" /> +254 700 000 000</li>
              <li className="flex items-center gap-3"><MapPin className="w-4 h-4" /> Nairobi, Kenya</li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-white/20 uppercase tracking-widest">
            © 2026 BasiGo Inc. All rights reserved.
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-widest text-white/20">
            <a href="#" className="hover:text-basi-green transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-basi-green transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-basi-green transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
