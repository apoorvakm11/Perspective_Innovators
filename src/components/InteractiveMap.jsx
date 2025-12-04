"use client"

import { motion } from "framer-motion"
import { Globe, Home, Layers, Users } from "lucide-react"

export default function WhatWeOffer() {
  const offerings = [
    {
      Icon: Globe,
      title: "Global Labs",
      description:
        "High-intensity sessions where students from different schools analyze shared scenarios and explore how culture, values, and context shape interpretation.",
    },
    {
      Icon: Layers,
      title: "Challenge Tracks",
      description:
        "Thought experiments, structured debates, simulations, and cases—designed to stretch perspective without academic pressure.",
    },
    {
      Icon: Users,
      title: "Cross-School Collaboration Cohorts",
      description:
        "Rolling cohorts where students reconnect and deepen their thinking through repeated global exposure.",
    },
    {
      Icon: Home,
      title: "Parent & School Partnership Layer",
      description:
        "Designed to fit real school schedules and home routines. Low friction, high relevance, zero teacher burden.",
    },
  ]

  return (
    <section className="py-24 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">What We Offer</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            The flagship workshop is the entry point. The real value is the continuous thinking & collaboration system
            that grows with students.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {offerings.map(({ Icon, title, description }, i) => (
            <motion.div
              key={i}
              className="p-8 rounded-xl bg-white border border-slate-200 shadow-sm hover:shadow-lg transition-all"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <motion.div
                className="w-14 h-14 rounded-lg bg-gradient-to-br from-cyan-400 to-lime-300 flex items-center justify-center text-slate-900 mb-4"
                whileHover={{ scale: 1.1, rotate: 10 }}
              >
                <Icon size={24} />
              </motion.div>

              <h3 className="text-xl font-semibold text-slate-900 mb-3">{title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
