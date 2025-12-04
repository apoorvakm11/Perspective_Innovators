"use client";
import { motion } from 'framer-motion';
import { ArrowLeft, Brain, Heart, Lightbulb, Users } from 'lucide-react';
import { useRouter } from "next/navigation";


export default function Workshop() {
  const router = useRouter();

  const workshops = [
    { Icon: Brain, title: 'Resilience Training', desc: 'Build mental strength and bounce-back ability' },
    { Icon: Heart, title: 'Emotional Intelligence', desc: 'Understand and manage emotions effectively' },
    { Icon: Users, title: 'Collaboration', desc: 'Work effectively with diverse teams globally' },
    { Icon: Lightbulb, title: 'Growth Mindset', desc: 'Embrace challenges and continuous learning' },
  ];

  return (
    <section className="py-20 px-6 bg-slate-900 min-h-screen">
      <div className="max-w-6xl mx-auto">

        {/* Back Button */}
        <motion.button
          onClick={() => router.back()}
          className="mb-10 flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <ArrowLeft size={20} />
          Back
        </motion.button>

        {/* Page Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-lime-300 to-cyan-400 bg-clip-text text-transparent">
              Launching Worldwide
            </span>
            <br />
            <span className="text-white">The K–12 Resilience Workshop</span>
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Comprehensive training designed to equip students with essential life skills and resilience for success.
          </p>
        </motion.div>

        {/* Workshop Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {workshops.map(({ Icon, title, desc }, i) => (
            <motion.div
              key={i}
              className="p-6 bg-slate-800/50 rounded-xl border border-cyan-400/20 hover:border-cyan-400/50 transition-all"
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, boxShadow: '0 0 30px rgba(6, 182, 212, 0.2)' }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-lime-300 to-cyan-400 flex items-center justify-center text-slate-900">
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white mb-2">{title}</h3>
                  <p className="text-slate-400">{desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Register Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            className="px-10 py-3 bg-gradient-to-r from-lime-300 to-cyan-400 text-slate-900 font-semibold rounded-lg hover:shadow-lg hover:shadow-lime-400/50 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Register Your School
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
}
