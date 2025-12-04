"use client";

import { motion } from "framer-motion";

export default function StoriesPage() {
  return (
    <div className="min-h-screen px-6 py-20 bg-gradient-to-br from-[#020617] via-[#00103a] to-[#003b72]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT COLUMN — TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          {/* HERO TITLE */}
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            ENTRY LAB — In Development
          </h1>

          {/* SUBHEADING */}
          <p className="text-xl text-slate-200">
            Where students first experience deeper, faster, global thinking.
          </p>

          {/* DESCRIPTION */}
          <p className="text-lg text-slate-300 leading-relaxed">
            We’re crafting Entry Lab as a high-impact starter experience where
            students build clarity, judgment, and real perspective by tackling
            modern dilemmas and collaborating with peers from completely
            different backgrounds.
          </p>

          {/* HIGHLIGHT */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl font-semibold text-white"
          >
            A modern thinking layer — not another subject.
          </motion.p>

          {/* SECONDARY BODY */}
          <p className="text-slate-300 leading-relaxed">
            Entry Lab is designed to spark the shift students rarely get in
            school: moving from memorizing answers → to expanding how they see,
            question, and interpret the world around them.
            <br />
            <br />
            Entry Lab will become the ignition point of our entire ecosystem.
          </p>
        </motion.div>

        {/* RIGHT COLUMN — VISUAL */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
            <div className="w-full h-80 rounded-3xl overflow-hidden border border-cyan-400/20 shadow-xl">
    <img
      src="/image.jpg"
      alt="Visual Space"
      className="w-full h-full object-cover"
    />
  </div>
        </motion.div>
      </div>
    </div>
  );
}
