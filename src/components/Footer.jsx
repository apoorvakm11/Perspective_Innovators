"use client";
import { motion } from 'framer-motion';
import { Linkedin, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { Icon: Linkedin, link: 'https://www.linkedin.com/company/perspective-innovators-a-passion-project/' },
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-950 to-blue-950 text-slate-300 py-16 px-6 border-t border-cyan-400/20">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Logo and Description */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-lime-300 bg-clip-text text-transparent mb-4">
              Perspective Innovators
            </h2>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Help build the next layer of learning.
            </p>
          </motion.div>

          {/* Contact Info + LinkedIn */}
        
<motion.div
  className="lg:col-span-3 flex flex-col gap-6 text-lg md:text-xl font-semibold"
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
>
  {/* Email */}
  <motion.div
    className="flex items-center gap-3 text-cyan-400"
    whileHover={{ scale: 1.2, textShadow: "0 0 8px #22d3ee", color: "#22d3ee" }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <Mail size={24} />
    <a href="mailto:mahesh.sridharamurthy@perspectiveinnovators.com" className="hover:text-cyan-300 transition">
      mahesh.sridharamurthy@perspectiveinnovators.com
    </a>
  </motion.div>

  {/* Location */}
  <motion.div
    className="flex items-center gap-3 text-cyan-400"
    whileHover={{ scale: 1.2, textShadow: "0 0 8px #22d3ee", color: "#22d3ee" }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <MapPin size={24} />
    <span>Global Initiative</span>
  </motion.div>

  {/* LinkedIn */}
  <motion.div
    className="flex items-center gap-3"
    whileHover={{ scale: 1.2 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    {socialLinks.map(({ Icon, link }, i) => (
      <motion.a
        key={i}
        href={link}
        className="w-12 h-12 rounded-lg bg-slate-800/50 border border-cyan-400/30 flex items-center justify-center text-cyan-400 hover:text-cyan-300 transition"
        whileHover={{ scale: 1.3, boxShadow: "0 0 15px #22d3ee" }}
        whileTap={{ scale: 0.95 }}
      >
        <Icon size={24} />
      </motion.a>
    ))}
  </motion.div>
</motion.div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm">
            © 2025 Perspective Innovators. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
