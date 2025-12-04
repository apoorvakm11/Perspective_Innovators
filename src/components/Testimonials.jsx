"use client"

import { motion } from "framer-motion";
import { Heart, Users, Zap } from "lucide-react";

export default function WhoWeBuiltFor() {
  const audiences = [
    {
      Icon: Users,
      title: "Students",
      description:
        "For high schoolers who crave deeper thinking—those drawn to big questions, diverse viewpoints, and the kind of clarity that sets them apart in a competitive world.",
    },
    {
      Icon: Heart,
      title: "Parents",
      description:
        "For parents who want their children to develop judgment, maturity, and thoughtful reasoning in a world dominated by distractions and automated shortcuts.",
    },
    {
      Icon: Zap,
      title: "Schools",
      description: "For schools seeking a future-ready, globally connected, low-lift addition to their learning model.",
    },
  ]

  return (
    <section className="py-24 px-6 bg-gradient-to-r from-white to-blue-50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-900"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Who We Build For
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {audiences.map(({ Icon, title, description }, i) => (
            <motion.div
              key={i}
              className="p-8 rounded-2xl bg-white shadow-md border border-slate-200 hover:shadow-xl transition-all"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8 }}
            >
              <motion.div
                className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 to-lime-300 flex items-center justify-center text-slate-900 mb-6"
                whileHover={{ scale: 1.15, rotate: 10 }}
              >
                <Icon size={28} />
              </motion.div>

              <h3 className="text-2xl font-bold text-slate-900 mb-4">{title}</h3>
              <p className="text-slate-700 leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
