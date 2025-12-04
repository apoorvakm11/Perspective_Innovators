"use client"

import { motion } from "framer-motion"
import { Bot, Globe, Layers, Zap } from "lucide-react"

export default function WhyThisWhyNow() {
  const challenges = [
    {
      Icon: Bot,
      label: "AI-generated answers",
      desc: "Instant AI responses alter how students learn and think",
    },
    {
      Icon: Zap,
      label: "Fragmented attention",
      desc: "Short-form content reduces sustained focus",
    },
    {
      Icon: Layers,
      label: "Curated echo chambers",
      desc: "Personalized feeds limit diverse perspectives",
    },
    {
      Icon: Globe,
      label: "Algorithmic influence",
      desc: "Students navigate a world shaped by global digital algorithms",
    },
  ]

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-slate-900">Why This, Why Now?</h2>

            <p className="text-lg text-slate-700 mb-6 leading-relaxed">
              School teaches subjects. We help students interpret the world shaping their future.
            </p>

            <div className="mb-8 p-6 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-sm font-semibold text-slate-900 mb-4">
                Today's high schooler grows up in a reality driven by:
              </p>
              <ul className="space-y-3">
                <li className="text-slate-700 flex items-start gap-3">
                  <span className="text-cyan-500 font-bold mt-1">•</span>
                  <span>Constant algorithmic input</span>
                </li>
                <li className="text-slate-700 flex items-start gap-3">
                  <span className="text-cyan-500 font-bold mt-1">•</span>
                  <span>AI-generated answers</span>
                </li>
                <li className="text-slate-700 flex items-start gap-3">
                  <span className="text-cyan-500 font-bold mt-1">•</span>
                  <span>Fragmented attention</span>
                </li>
                <li className="text-slate-700 flex items-start gap-3">
                  <span className="text-cyan-500 font-bold mt-1">•</span>
                  <span>Curated echo chambers</span>
                </li>
              </ul>
            </div>

            <p className="text-slate-700 leading-relaxed">
              Technology allows students to work with peers globally, yet schools remain localized. Students rarely
              collaborate deeply with peers who see issues through completely different lenses.
            </p>
            <p className="text-slate-700 leading-relaxed mt-4">
              We fill this gap—offering structured exposure, intentional collaboration, and authentic thinking
              experiences that school systems don't have the bandwidth to build.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="space-y-6">
              {/* Flow diagram */}
              <div className="space-y-4">
                {[
                  {
                    label: "Inputs",
                    desc: "Constant information overload",
                    color: "from-slate-600 to-slate-700",
                  },
                  {
                    label: "Confusion",
                    desc: "Fragmented perspectives",
                    color: "from-orange-400 to-orange-500",
                  },
                  {
                    label: "Collaboration",
                    desc: "Structured group thinking",
                    color: "from-cyan-400 to-cyan-500",
                  },
                  {
                    label: "Perspective",
                    desc: "Expanded viewpoints",
                    color: "from-lime-300 to-lime-400",
                  },
                  {
                    label: "Clarity",
                    desc: "Actionable understanding",
                    color: "from-emerald-400 to-emerald-500",
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative"
                  >
                    <div className={`p-4 rounded-lg bg-gradient-to-r ${item.color} text-white`}>
                      <p className="font-semibold text-sm">{item.label}</p>
                      <p className="text-xs opacity-90">{item.desc}</p>
                    </div>
                    {idx < 4 && (
                      <div className="flex justify-center -my-2 relative z-10">
                        <div className="text-2xl text-slate-300">↓</div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
