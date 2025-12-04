"use client"

import { motion } from "framer-motion"
import { Rocket, Telescope } from "lucide-react"

export default function VisionMission() {
  const cards = [
    {
      Icon: Telescope,
      title: "Vision",
      description:
        "To build a collaborative learning ecosystem that expands students' perspectives through shared experiences, diverse exposure, and thoughtful exploration.",
      color: "from-cyan-400 to-blue-500",
    },
    {
      Icon: Rocket,
      title: "Mission",
      description:
        "To enable students to grow through shared challenges, global collaboration, and structured exploration that expands how they think and see the world.",
      color: "from-lime-300 to-cyan-400",
    },
  ]

  return (
    <section className="py-20 px-6 bg-slate-100">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-900"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Vision & Mission
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {cards.map(({ Icon, title, description, color }, i) => (
            <motion.div
              key={i}
              className="p-8 md:p-10 rounded-2xl bg-white shadow-md border border-slate-200 hover:shadow-lg transition-all"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -5 }}
            >
              <motion.div
                className={`w-16 h-16 rounded-full bg-gradient-to-br ${color} p-3 mb-6 flex items-center justify-center text-white`}
                whileHover={{ scale: 1.1, rotate: 10 }}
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
