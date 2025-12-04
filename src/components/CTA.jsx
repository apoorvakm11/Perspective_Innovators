"use client"

import { motion } from "framer-motion";
import Link from "next/link";
export default function FinalCTA() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-slate-900 to-blue-950">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-8 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Help build the next layer of learning.
        </motion.h2>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
           <Link href="/auth/login">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white text-slate-900 font-semibold rounded-lg hover:shadow-lg hover:shadow-white/20 transition-all"
          >
            Join Early Access
          </motion.button>
          </Link>
           <Link href="/auth/login">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all"
          >
            Partner With Us
          </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
