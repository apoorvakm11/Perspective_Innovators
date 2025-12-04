"use client"

import { motion } from "framer-motion";
import { BookOpen, Brain, Globe, Lightbulb, Network, Users, Zap } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="w-full overflow-x-hidden">

      {/* SECTION 0: HEADER AREA */}
      <header className="relative bg-gradient-to-br from-[#0D1B3D] to-[#1A3A73] text-white py-24 md:py-32 text-center px-6">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">About Us</h1>
          <p className="text-lg md:text-xl font-light opacity-90">
            A global collaboration space helping high school students think deeper, broader, and beyond the obvious.
          </p>
        </motion.div>
      </header>

      {/* SECTION 1 */}
      <section className="bg-[#F1F6FE] py-20 md:py-28 px-6">
        <motion.div
          className="max-w-2xl mx-auto text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <p className="text-2xl md:text-3xl font-serif text-[#0D1B3D] leading-relaxed">
            The future will belong to young people who know how to think independently, work across cultures, and
            interpret the world with clarity. In an era shaped by information overload and accelerated by AI, the real
            advantage is no longer knowledge—it is the ability to make sense of it.
          </p>
          <p className="text-lg md:text-xl font-serif text-[#0D1B3D] leading-relaxed mt-6 opacity-90">
            One is initiated to help high school students grow into thinkers who can understand complexity, collaborate
            with intent, and rise above the noise of a distracted world.
          </p>
        </motion.div>
      </section>

      {/* SECTION 2 */}
      <section className="bg-white py-20 md:py-28 px-6">
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-1 h-12 bg-[#28A6A6]"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A32]">How One Shapes Student Thinking</h2>
          </div>

          <div className="space-y-6 text-[#2A2D35] leading-relaxed text-lg">
            <p>
              Instead of adding more content to already crowded minds, One creates a modern environment where students
              sharpen how they observe, interpret, and respond to the world around them. Students do this through a
              blend of structured challenges, collaborative projects, guided exchanges, and experiences that expose them
              to peers with different cultural, ethical, and social backgrounds.
            </p>
            <p>
              When students work with others who think differently, they begin to question, analyze, and expand the way
              they look at ideas, people, and situations. This is where deeper understanding begins—not in isolation,
              but in interaction.
            </p>
          </div>
        </motion.div>
      </section>

      {/* SECTION 3 */}
      <section className="bg-[#EAF2FF] py-20 md:py-28 px-6">
        <motion.div
          className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2, duration: 0.8 }
            }
          }}
        >
          <motion.div variants={{ hidden: { x: -40, opacity: 0 }, visible: { x: 0, opacity: 1 } }}>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A32] mb-6">Why This Matters</h2>
            <p className="text-[#2A2D35] leading-relaxed text-lg mb-6">
              Across traditional school systems, perspective is treated as something students "eventually" acquire. But
              in reality, it forms through exposure—through the people they meet, the conversations they have, the
              problems they solve together, and the differences they learn to navigate.
            </p>
            <p className="text-[#2A2D35] leading-relaxed text-lg">
              One brings this missing layer to high school learning by giving students consistent opportunities to
              collaborate beyond their immediate world. It is learning through contrast, context, and real experience.
            </p>
          </motion.div>

          <motion.div
            className="flex justify-center"
            variants={{ hidden: { x: 40, opacity: 0 }, visible: { x: 0, opacity: 1 } }}
          >
              <motion.div
    className="w-[400px] h-[300px] rounded-2xl bg-gradient-to-br from-[#28A6A6]/20 to-[#1A3A73]/20 flex items-center justify-center border-2 border-[#28A6A6]/30 overflow-hidden"
    animate={{ rotate: [0, 2, -2, 0] }}
    transition={{ duration: 6, repeat: Infinity }}
  >
    <img
      src="/global.jpg"
      alt="Global Visual"
      className="w-full h-full object-cover opacity-80"
    />
  </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* SECTION 4 */}
      <section className="bg-white py-20 md:py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A32] mb-2">How We Work</h2>
            <div className="w-16 h-1 bg-[#28A6A6]"></div>
          </motion.div>

          <p className="text-[#2A2D35] leading-relaxed text-lg mb-8">
            We operate as a global collaboration platform, connecting students from different schools and communities
            into an evolving ecosystem of curated experiences.
          </p>

          <div className="space-y-8">

            {/* Block 1 */}
            <motion.div
              className="flex gap-6 items-start"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF2FF]">
                  <Lightbulb className="text-[#28A6A6]" size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0C1A32] mb-2">Introductory Experience</h3>
                <p className="text-[#2A2D35] leading-relaxed">
                  The first step is an introductory experience designed to spark exploration and help students engage
                  with perspectives different from their own.
                </p>
              </div>
            </motion.div>

            {/* Block 2 */}
            <motion.div
              className="flex gap-6 items-start"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF2FF]">
                  <Network className="text-[#28A6A6]" size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0C1A32] mb-2">Broader Journey</h3>
                <p className="text-[#2A2D35] leading-relaxed">
                  Beyond this starting point lies a broader journey of cross-school interactions, thematic projects,
                  mentor-led explorations, and structured thinking opportunities that help students develop a clearer,
                  more mature understanding of how the world works and where they fit within it.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 5 */}
      <section className="bg-gradient-to-r from-white to-[#EDF4FF] py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-[#0C1A32] mb-12 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
          >
            Who We Serve
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">

            {/* Card 1 */}
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-lg border border-[#28A6A6]/10"
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="mb-4 flex justify-center">
                <div className="h-16 w-16 rounded-full bg-[#EAF2FF] flex items-center justify-center">
                  <Users className="text-[#28A6A6]" size={32} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[#0C1A32] mb-4 text-center">Students</h3>
              <p className="text-[#2A2D35] leading-relaxed text-center">
                A space for thoughtful exploration and deeper questioning where students can challenge their
                perspectives and grow.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-lg border border-[#28A6A6]/10"
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="mb-4 flex justify-center">
                <div className="h-16 w-16 rounded-full bg-[#EAF2FF] flex items-center justify-center">
                  <Zap className="text-[#28A6A6]" size={32} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[#0C1A32] mb-4 text-center">Parents</h3>
              <p className="text-[#2A2D35] leading-relaxed text-center">
                A thoughtful and safe environment where their children can build depth and clarity during a formative
                stage of life.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-lg border border-[#28A6A6]/10"
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="mb-4 flex justify-center">
                <div className="h-16 w-16 rounded-full bg-[#EAF2FF] flex items-center justify-center">
                  <BookOpen className="text-[#28A6A6]" size={32} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[#0C1A32] mb-4 text-center">Schools</h3>
              <p className="text-[#2A2D35] leading-relaxed text-center">
                A forward-looking path to integrate future-ready thinking and global collaboration without disrupting
                academic structures.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SECTION 6 */}
      <section className="bg-white py-20 md:py-28 px-6 relative">
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex gap-6">
            <div className="w-1 bg-[#EAF2FF] flex-shrink-0"></div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0C1A32] mb-6">Where This Began</h2>
              <p className="text-[#2A2D35] leading-relaxed text-lg mb-6">
                <span className="bg-yellow-100/30 px-2 py-1 rounded">
                  We did not begin as a commercial initiative.
                </span>{" "}
                It began as a deeply personal pursuit: a long-standing interest in how young people think, how
                environments shape judgment, and how perspectives shift when exposed to different viewpoints.
              </p>
              <p className="text-[#2A2D35] leading-relaxed text-lg">
                What started as personal exploration gradually evolved into a structured ecosystem designed for
                students, parents, and schools seeking deeper, more thoughtful learning.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 7 */}
      <section className="bg-gradient-to-r from-[#F0F7FF] to-[#E8FFF9] py-20 md:py-32 px-6">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-[#0C1A32] mb-8">The Future We Are Preparing For</h2>
          <p className="text-[#2A2D35] leading-relaxed text-xl mb-8">
            The world is shifting quickly. AI will redefine what learning looks like, but human judgment, global
            awareness, and the ability to work across differences will remain essential.
          </p>
          <p className="text-[#2A2D35] leading-relaxed text-xl">
            One prepares students for that future—not by giving them more information, but by shaping how they
            understand it, question it, and act within it.
          </p>

          <div className="flex justify-center gap-8 mt-12">
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }}>
              <Zap className="text-[#28A6A6] opacity-20" size={48} />
            </motion.div>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity }}>
              <Globe className="text-[#28A6A6] opacity-20" size={48} />
            </motion.div>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }}>
              <Brain className="text-[#28A6A6] opacity-20" size={48} />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* FINAL SECTION */}
      <section className="bg-gradient-to-br from-[#0D1B3D] to-[#1A3A73] text-white py-24 md:py-32 text-center px-6">
        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Help Build the Next Layer of Learning</h2>
          <p className="text-lg opacity-90 mb-8">
            Join us in creating a space where young minds can think more deeply and collaborate more meaningfully.
          </p>
          <Link href="/auth/login">
          <motion.button
            className="px-8 py-4 bg-[#28A6A6] text-white font-semibold rounded-lg hover:bg-[#1e8585] transition-colors"
            whileHover={{ scale: 1.05 }}
          >
            Get Involved
          </motion.button>
          </Link>
        </motion.div>
      </section>

    </div>
  );
}
