"use client"

import { motion } from "framer-motion"
import { Globe } from "lucide-react"
import Link from "next/link"

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
  hover: {
    y: -8,
    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
    transition: {
      duration: 0.3,
      ease: "easeOut",
    },
  },
}

const charVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
}

export default function ParentsPage() {
  const titleText = "Expanding Perspective, Building Strength"
  const titleChars = titleText.split("")

  return (
    <main className="w-full">
      {/* Header Section */}
      <header className="w-full bg-gradient-to-r from-[#0D1B3D] to-[#1A3A73] pt-16 pb-2 px-4 text-white">
        <motion.div
          className="text-center mb-20 relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Floating Globe Icon with enhanced animation */}
          <motion.div
            className="flex justify-center mb-6"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 4, ease: "easeInOut" }}
          >
            <motion.div
              className="p-6 rounded-full bg-gradient-to-br from-lime-300/30 to-cyan-400/20 backdrop-blur-xl border border-cyan-400/20"
              animate={{
                boxShadow: [
                  "0 0 20px rgba(34, 197, 94, 0.3)",
                  "0 0 40px rgba(34, 197, 94, 0.5)",
                  "0 0 20px rgba(34, 197, 94, 0.3)",
                ],
              }}
              transition={{ repeat: Number.POSITIVE_INFINITY, duration: 3 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Number.POSITIVE_INFINITY, duration: 20, ease: "linear" }}
              >
                <Globe size={52} className="text-cyan-300" />
              </motion.div>
            </motion.div>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            <motion.span
              className="bg-white bg-clip-text text-transparent"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {titleChars.map((char, index) => (
                <motion.span key={index} variants={charVariants} className="inline-block">
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.span>
          </h2>
          <motion.p
  className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto mt-4 italic text-center"
  initial={{ opacity: 0, y: 10 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  Parents - Guiding hands, open hearts, endless possibilities.
</motion.p>
        </motion.div>
      </header>

      {/* Back Link */}
      <nav className="w-full bg-gradient-to-r from-[#0D1B3D] to-[#1A3A73] border-b border-gray-200 sticky top-0 z-10 px-4">
        <div className="max-w-6xl mx-auto py-4">
          <Link href="/" className="text-white hover:text-gray-200 font-medium transition-colors">
            ← Back to Home
          </Link>
        </div>
      </nav>

      {/* Content Section */}
      <section className="w-full bg-[#F1F6FE] py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="bg-white rounded-lg shadow-sm p-8 md:p-12"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
            >
              <motion.div className="mb-8" variants={containerVariants} initial="hidden" animate="visible">
                <motion.h2
                  className="text-3xl md:text-4xl font-bold text-[#0D1B3D] mb-6 text-balance"
                  variants={itemVariants}
                >
                  "Your perspective is a lens. The wider it gets, the stronger you become."
                </motion.h2>
              </motion.div>

              <motion.div
                className="space-y-4 text-gray-700 leading-relaxed"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.p variants={itemVariants}>
                  As adults, we know how long it took for our own perspective to form — through years of people we met,
                  mistakes we made, places we saw, and beliefs we questioned. But today's world moves too fast for
                  students to wait for perspective to "happen" slowly. It must be built with intention.
                </motion.p>
                <motion.p variants={itemVariants}>
                  Real perspective has multiple dimensions: cultural, ethical, social, analytical, emotional, and
                  contextual. And students need structured ways to explore these dimensions using analytical methods —
                  comparing viewpoints, interpreting situations, and understanding why people think differently. This
                  space gives them that opportunity early, in a guided, thoughtful way.
                </motion.p>
              </motion.div>

              <motion.div className="my-8" variants={containerVariants} initial="hidden" animate="visible">
                <motion.h3 className="text-xl font-semibold text-[#0D1B3D] mb-4" variants={itemVariants}>
                  How it benefits your child
                </motion.h3>
                <motion.ul
                  className="space-y-3 text-gray-700"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <motion.li className="flex items-start gap-3" variants={itemVariants}>
                    <span className="text-[#0D1B3D] font-bold mt-1">•</span>
                    <span>Better decision-making</span>
                  </motion.li>
                  <motion.li className="flex items-start gap-3" variants={itemVariants}>
                    <span className="text-[#0D1B3D] font-bold mt-1">•</span>
                    <span>Stronger communication and reflection</span>
                  </motion.li>
                  <motion.li className="flex items-start gap-3" variants={itemVariants}>
                    <span className="text-[#0D1B3D] font-bold mt-1">•</span>
                    <span>Ability to work with peers from different cultures</span>
                  </motion.li>
                  <motion.li className="flex items-start gap-3" variants={itemVariants}>
                    <span className="text-[#0D1B3D] font-bold mt-1">•</span>
                    <span>A healthier relationship with information and technology</span>
                  </motion.li>
                </motion.ul>
              </motion.div>

              <motion.div
                className="bg-gradient-to-r from-[#0D1B3D] to-[#1A3A73] text-white p-8 rounded-lg mt-8 transform transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/50"
                whileHover={{
                  y: -4,
                  boxShadow: "0 25px 50px rgba(13, 27, 61, 0.3)",
                }}
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(34, 197, 94, 0.1)",
                    "0 0 40px rgba(34, 197, 94, 0.2)",
                    "0 0 20px rgba(34, 197, 94, 0.1)",
                  ],
                }}
                transition={{
                  boxShadow: {
                    repeat: Number.POSITIVE_INFINITY,
                    duration: 3,
                  },
                }}
              >
                <motion.h3 className="text-2xl font-bold mb-2" variants={itemVariants}>
                  Coming soon
                </motion.h3>
                <motion.p variants={itemVariants}>
                  We're crafting an experience that complements school learning by giving students space to think
                  deeper, explore broader perspectives, and strengthen the abilities that shape real-world judgment.
                </motion.p>
                <motion.p className="mt-4 text-gray-200" variants={itemVariants}>
                  Tune in for the latest updates.
                </motion.p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
