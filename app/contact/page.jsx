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

export default function SchoolsPage() {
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
  Schools - Teaching beyond books, preparing for life.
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
                  Expanding Perspective at Scale
                </motion.h2>
              </motion.div>

              <motion.div
                className="space-y-4 text-gray-700 leading-relaxed"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.p variants={itemVariants}>
                  Students grow up inside familiar boundaries — their school, their community, their immediate
                  environment. These spaces shape them, but they also limit how far their thinking can stretch. True
                  perspective develops when young people are exposed to different ways of interpreting the same
                  situation, solving the same challenge, or understanding the same idea.
                </motion.p>
                <motion.p variants={itemVariants}>Our initiative is built on this foundation.</motion.p>
                <motion.p variants={itemVariants}>
                  When students collaborate with peers from other schools, cultures, and backgrounds, they begin to
                  expand their mental map. They compare reasoning styles, question assumptions, and recognize how
                  different realities shape different interpretations. This exposure strengthens clarity, judgment,
                  resilience, and the ability to think under pressure — attributes every modern learner needs.
                </motion.p>
                <motion.p variants={itemVariants}>
                  In many ways, it works like Japanese Kintsugi: a broken object isn't hidden; it's repaired with gold.
                  New cultures and new viewpoints don't simply add information — they add new meaning. They help
                  students understand challenges through multiple lenses, and appreciate that there are many ways to
                  build strength and insight.
                </motion.p>
              </motion.div>

              <motion.div className="my-8" variants={containerVariants} initial="hidden" animate="visible">
                <motion.h3 className="text-xl font-semibold text-[#0D1B3D] mb-4" variants={itemVariants}>
                  What we offer schools
                </motion.h3>
                <motion.p className="text-gray-700 mb-4" variants={itemVariants}>
                  We offer schools a partnership that enables this type of growth. By collaborating with us, schools can
                  provide their students with structured opportunities to connect with global peers, participate in
                  cross-cultural tasks, and learn through comparison, discussion, and reflection. This is not an
                  additional burden on school schedules — it is an ecosystem that complements academic learning with
                  essential real-world exposure.
                </motion.p>
              </motion.div>

              <motion.div
                className="bg-blue-50 border-l-4 border-[#0D1B3D] p-6 my-8 transform transition-all duration-300 hover:bg-blue-100"
                whileHover={{
                  x: 8,
                  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.05)",
                }}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
              >
                <motion.h3 className="text-lg font-semibold text-[#0D1B3D] mb-3" variants={itemVariants}>
                  Through this collaboration, students gain the space to:
                </motion.h3>
                <motion.ul
                  className="space-y-3 text-gray-700"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <motion.li className="flex items-start gap-3" variants={itemVariants}>
                    <span className="text-[#0D1B3D] font-bold mt-1">•</span>
                    <span>Understand how diverse backgrounds influence approaches to the same problem</span>
                  </motion.li>
                  <motion.li className="flex items-start gap-3" variants={itemVariants}>
                    <span className="text-[#0D1B3D] font-bold mt-1">•</span>
                    <span>Compare thinking styles across cultures and communities</span>
                  </motion.li>
                  <motion.li className="flex items-start gap-3" variants={itemVariants}>
                    <span className="text-[#0D1B3D] font-bold mt-1">•</span>
                    <span>Develop genuine curiosity about perspectives they have not yet encountered</span>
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
                <motion.h3 className="text-xl font-bold mb-3" variants={itemVariants}>
                  An Opportunity for Your School
                </motion.h3>
                <motion.p variants={itemVariants}>
                  For schools, this is an opportunity to give students something their classrooms alone cannot always
                  offer — a global peer network that expands thinking, strengthens maturity, and prepares them for a
                  world where collaboration across cultures is the norm.
                </motion.p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
