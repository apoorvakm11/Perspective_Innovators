"use client"

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-950 flex items-center justify-center px-6 py-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl opacity-40"></div>
      </div>

      <div className="max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Hero Quote */}
            <h1 className="text-5xl md:text-6xl font-bold mb-8 text-white leading-tight text-balance">
              When information becomes infinite,{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-lime-300 bg-clip-text text-transparent">
                perspective becomes power.
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-cyan-300 font-semibold mb-6">
              Where high school students learn to think beyond the obvious
            </p>

            {/* Description */}
            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-lg">
              A modern learning layer where high school students shape their perspective through global collaboration,
              structured challenges, and exposure to diverse ways of thinking.
            </p>

            {/* Highlight Line */}
            <div className="mb-12 pb-6 border-b border-cyan-400/30">
              <p className="text-base text-cyan-300 font-medium">A modern learning layer — not another subject.</p>
            </div>

            {/* Secondary Body */}
            <p className="text-slate-300 mb-10 leading-relaxed max-w-lg">
              A global learning space where students learn to question, compare, and reframe ideas with a wider
              world—through collaboration, curated thinking challenges, and experience-based interactions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
               <Link href="/auth/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-yellow-300 to-yellow-400 text-slate-900 font-semibold rounded-lg hover:shadow-lg hover:shadow-yellow-400/50 transition-all"
              >
                Join Early Access
              </motion.button>
              </Link>
              <Link href="/auth/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all"
              >
                For Schools & Parents
              </motion.button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-96 md:h-full min-h-96"
          >
            <div className="relative h-full bg-gradient-to-br from-cyan-500/20 to-lime-500/10 rounded-2xl p-8 flex items-center justify-center border border-cyan-400/30 overflow-hidden">
              {/* Abstract network visualization */}
              <svg className="absolute inset-0 w-full h-full opacity-50" viewBox="0 0 400 400">
                {/* Curved connection lines */}
                <path d="M 100 150 Q 200 100 300 150" stroke="rgba(34, 197, 94, 0.3)" strokeWidth="2" fill="none" />
                <path d="M 100 250 Q 200 300 300 250" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="2" fill="none" />
                <path
                  d="M 80 200 L 320 200"
                  stroke="rgba(164, 211, 235, 0.2)"
                  strokeWidth="1"
                  fill="none"
                  strokeDasharray="5,5"
                />

                {/* Connection nodes */}
                <circle cx="100" cy="150" r="6" fill="#22c55e" opacity="0.6" />
                <circle cx="200" cy="100" r="6" fill="#06b6d4" opacity="0.7" />
                <circle cx="300" cy="150" r="6" fill="#22c55e" opacity="0.6" />
                <circle cx="100" cy="250" r="6" fill="#06b6d4" opacity="0.7" />
                <circle cx="200" cy="300" r="6" fill="#22c55e" opacity="0.6" />
                <circle cx="300" cy="250" r="6" fill="#06b6d4" opacity="0.7" />
                <circle cx="200" cy="200" r="8" fill="#bef264" opacity="0.8" />
              </svg>

              {/* Soft curved shapes */}
              <div className="absolute top-12 right-12 w-32 h-32 bg-gradient-to-br from-cyan-400/20 to-lime-300/10 rounded-full blur-2xl"></div>
              <div className="absolute bottom-12 left-12 w-40 h-40 bg-gradient-to-tr from-lime-300/10 to-cyan-400/15 rounded-full blur-3xl"></div>

              {/* Center text indicator */}
              <div className="relative z-10 text-center">
                <p className="text-sm font-semibold text-cyan-300">Global Network</p>
                <p className="text-xs text-slate-400 mt-1">Connected Learning Community</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
