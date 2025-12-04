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

export default function StudentsPage() {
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
  Students - Dream, discover, and do.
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
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <motion.div
              className="bg-gradient-to-r from-[#0D1B3D] to-[#1A3A73] text-white rounded-lg shadow-lg p-8 md:p-12 mb-8 relative overflow-hidden"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
            >
              {/* Animated Background Glow */}
              <motion.div
                className="absolute inset-0 blur-[120px] bg-cyan-400/5 rounded-full -z-10"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0.8, 0.5],
                }}
                transition={{ repeat: Number.POSITIVE_INFINITY, duration: 4 }}
              />
              <motion.div className="relative z-10" variants={containerVariants} initial="hidden" animate="visible">
                <motion.h2
                  className="text-3xl md:text-5xl font-bold mb-6 text-balance leading-tight"
                  variants={itemVariants}
                >
                  See how different the world feels when your mind finally gets some room to grow.
                </motion.h2>
                <motion.p className="text-lg text-gray-200 leading-relaxed max-w-2xl" variants={itemVariants}>
                  You've always been told to "see the bigger picture." But nobody really explains how you're supposed to
                  do that.
                </motion.p>
              </motion.div>
            </motion.div>

            {/* Content Cards with staggered animation */}
            <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
              <motion.div
                className="bg-white rounded-lg shadow-sm p-8 md:p-10 border border-gray-100 transform transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px]"
                variants={cardVariants}
                whileHover="hover"
              >
                <motion.h3 className="text-2xl font-bold text-[#0D1B3D] mb-4" variants={itemVariants}>
                  Your Window to the World
                </motion.h3>
                <motion.p className="text-gray-700 leading-relaxed mb-4" variants={itemVariants}>
                  Most of us grow up looking at the world through one small window — our school, our friends, our city,
                  the things we already know. Perspective isn't just one skill you magically develop. It comes from a
                  mix of things: how you compare ideas, how you question them, how you read people, how you deal with
                  setbacks, how you think when things get messy, how you look past what's familiar.
                </motion.p>
                <motion.p className="text-gray-700 leading-relaxed" variants={itemVariants}>
                  This is your chance to step outside that one window — and see how different the world feels when your
                  mind finally gets some room to grow.
                </motion.p>
              </motion.div>

              {/* Card 2 */}
              <motion.div
                className="bg-white rounded-lg shadow-sm p-8 md:p-10 border border-gray-100 transform transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px]"
                variants={cardVariants}
                whileHover="hover"
              >
                <motion.h3 className="text-2xl font-bold text-[#0D1B3D] mb-4" variants={itemVariants}>
                  The Puzzle is Different for Everyone
                </motion.h3>
                <motion.p className="text-gray-700 leading-relaxed mb-4" variants={itemVariants}>
                  Two people can stare at the same puzzle and somehow see two completely different things. That
                  difference isn't talent — it's perspective. And honestly, talking to someone from another background
                  is like adding a new country to your mental map. Suddenly the world is way bigger than the place you
                  started.
                </motion.p>
                <motion.p className="text-gray-700 leading-relaxed" variants={itemVariants}>
                  Perspective gets built from all kinds of dimensions: analytical thinking, resilience, judgment,
                  reflection, comparison… and exposure to people who don't think like you at all. School teaches you the
                  pieces. Life teaches you how to put them together. Here, you start seeing the puzzle in ways you
                  probably haven't before.
                </motion.p>
              </motion.div>

              {/* Card 3 */}
              <motion.div
                className="bg-white rounded-lg shadow-sm p-8 md:p-10 border border-gray-100 transform transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px]"
                variants={cardVariants}
                whileHover="hover"
              >
                <motion.h3 className="text-2xl font-bold text-[#0D1B3D] mb-4" variants={itemVariants}>
                  Clarity Comes from Slowing Down
                </motion.h3>
                <motion.p className="text-gray-700 leading-relaxed mb-4" variants={itemVariants}>
                  Most of your day is spent reacting — classes, deadlines, routines, notifications. That makes you fast,
                  but it doesn't make you clear. Perspective comes when you slow down enough to compare ideas,
                  understand other cultures, think with intention, question what looks "normal," and stay steady even
                  when things get difficult.
                </motion.p>
                <motion.p className="text-gray-700 leading-relaxed" variants={itemVariants}>
                  And the thing nobody says out loud: you can't build perspective alone. Your thinking grows only when
                  it bumps into someone else's — someone from another school, another culture, another reality.
                </motion.p>
              </motion.div>

              {/* Card 4 */}
              <motion.div
                className="bg-white rounded-lg shadow-sm p-8 md:p-10 border border-gray-100 transform transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px]"
                variants={cardVariants}
                whileHover="hover"
              >
                <motion.h3 className="text-2xl font-bold text-[#0D1B3D] mb-4" variants={itemVariants}>
                  Gold in the Differences
                </motion.h3>
                <motion.p className="text-gray-700 leading-relaxed mb-4" variants={itemVariants}>
                  In Japanese Kintsugi, broken pieces are joined with gold. It's a reminder that different cultures
                  don't just give you new answers; they give you new meanings. That's where the real shift happens — in
                  contrast, in comparison, in exposure.
                </motion.p>
              </motion.div>

              {/* Card 5 */}
              <motion.div
                className="bg-white rounded-lg shadow-sm p-8 md:p-10 border border-gray-100 transform transition-all duration-300 hover:shadow-lg hover:translate-y-[-4px]"
                variants={cardVariants}
                whileHover="hover"
              >
                <motion.h3 className="text-2xl font-bold text-[#0D1B3D] mb-4" variants={itemVariants}>
                  What We Build for You
                </motion.h3>
                <motion.ul className="space-y-3 mb-6" variants={containerVariants} initial="hidden" animate="visible">
                  <motion.li className="flex items-start gap-3" variants={itemVariants}>
                    <span className="text-[#0D1B3D] font-bold text-lg mt-1">✓</span>
                    <span className="text-gray-700">See how students from different cultures think</span>
                  </motion.li>
                  <motion.li className="flex items-start gap-3" variants={itemVariants}>
                    <span className="text-[#0D1B3D] font-bold text-lg mt-1">✓</span>
                    <span className="text-gray-700">Understand why people solve the same challenge differently</span>
                  </motion.li>
                  <motion.li className="flex items-start gap-3" variants={itemVariants}>
                    <span className="text-[#0D1B3D] font-bold text-lg mt-1">✓</span>
                    <span className="text-gray-700">Get curious about the things you don't know yet</span>
                  </motion.li>
                </motion.ul>
              </motion.div>

              {/* Call to Action */}
              <motion.div
                className="bg-gradient-to-r from-[#0D1B3D] to-[#1A3A73] text-white rounded-lg shadow-lg p-8 md:p-10 relative overflow-hidden"
                variants={cardVariants}
                whileHover="hover"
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
                <motion.div
                  className="absolute inset-0 blur-[120px] bg-cyan-400/5 rounded-full -z-10"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{ repeat: Number.POSITIVE_INFINITY, duration: 4 }}
                />
                <motion.div className="relative z-10" variants={containerVariants} initial="hidden" animate="visible">
                  <motion.h3 className="text-2xl font-bold mb-3" variants={itemVariants}>
                    The Moment You Ask Questions
                  </motion.h3>
                  <motion.p className="text-lg text-gray-100 leading-relaxed mb-4" variants={itemVariants}>
                    The moment you start asking "Why do they see it like that?", "How did I miss this?","What else is
                    out there?" — that's when real growth begins."What else is out there?" — that's when real growth
                    begins.
                  </motion.p>
                  <motion.p className="text-gray-200" variants={itemVariants}>
                    We simply give you the place where that curiosity can start.
                  </motion.p>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
