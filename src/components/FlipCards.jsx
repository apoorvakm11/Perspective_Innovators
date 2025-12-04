"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export default function StudyCardStacks() {
 
const sets = [
  // 1️⃣ Global Collaboration
  {
    title: "Global Collaboration",
    color: "from-blue-400 to-cyan-500",
    cards: [
      { id: "collab-1", front: "Global Collaboration ", back: "Learn through real conversations and shared challenges with peers worldwide.", icon: "🌍" },
      { id: "collab-2", front: "Global Collaboration ", back: "Connect", icon: "🌍" },
      { id: "collab-3", front: "Global Collaboration", back: "Exchange", icon: "🌍" },
      { id: "collab-4", front: "Global Collaboration ", back: "Challenge", icon: "🌍" },
      { id: "collab-5", front: "Global Collaboration ", back: "Grow", icon: "🌍" },
     
    ],
  },

  // 2️⃣ Diverse Perspectives
  {
    title: "Diverse Perspectives",
    color: "from-emerald-400 to-teal-500",
    cards: [
      { id: "persp-1", front: "Diverse Perspectives ", back: "Understand more by comparing viewpoints, not just collecting information.", icon: "🔍" },
      { id: "persp-2", front: "Diverse Perspectives ", back: "Comparison", icon: "🔍" },
      { id: "persp-3", front: "Diverse Perspectives ", back: "Contrast", icon: "🔍" },
      { id: "persp-4", front: "Diverse Perspectives ", back: "Perspective", icon: "🔍" },
      { id: "persp-5", front: "Diverse Perspectives ", back: "Clarity", icon: "🔍" },
      
    ],
  },

  // 3️⃣ Real-World Thinking
  {
    title: "Real-World Thinking",
    color: "from-purple-400 to-indigo-500",
    cards: [
      { id: "real-1", front: "Real-World Thinking ", back: "Build the clarity and judgment students need to navigate real-life situations.", icon: "🧠" },
      { id: "real-2", front: "Real-World Thinking ", back: "Clarity", icon: "🧠" },
      { id: "real-3", front: "Real-World Thinking ", back: "Decision-Making", icon: "🧠" },
      { id: "real-4", front: "Real-World Thinking ", back: "Mental Models", icon: "🧠" },
      { id: "real-5", front: "Real-World Thinking ", back: "Practical Judgement", icon: "🧠" },
      
    ],
  },

  // 4️⃣ Reflective Growth
  {
    title: "Reflective Growth",
    color: "from-rose-400 to-pink-500",
    cards: [
      { id: "reflect-1", front: "Reflective Growth ", back: "Grow through guided reflection that turns collaboration into deeper understanding.", icon: "✨" },
      { id: "reflect-2", front: "Reflective Growth ", back: "Collaboration", icon: "✨" },
      { id: "reflect-3", front: "Reflective Growth ", back: "Reflection", icon: "✨" },
      { id: "reflect-4", front: "Reflective Growth ", back: "Maturity", icon: "✨" },
      { id: "reflect-5", front: "Reflective Growth ", back: "Perspective", icon: "✨" },
    
    ],
  },
];


  // Track how many cards in each set have been exploded (0..6)
  const [expandedCounts, setExpandedCounts] = useState([0, 0, 0, 0]);
  
  const isStacked = (setIndex) => expandedCounts[setIndex] === 0;

  const handleStackClick = (setIndex) => {
    setExpandedCounts((prev) => {
      const next = [...prev];
      // increment up to number of cards
      if (next[setIndex] < sets[setIndex].cards.length) next[setIndex] += 1;
      return next;
    });
  };

  // Handler: clicking any expanded card collapses all (requirement)
  const handleExpandedCardClick = (setIndex) => {
    // collapse this set: return all back to stacked and flip front
    setExpandedCounts((prev) => {
      const next = [...prev];
      next[setIndex] = 0;
      return next;
    });
  };

  // Motion presets
  const cardSpring = { type: "spring", stiffness: 220, damping: 20 };
  const floatAnim = { y: [0, -8, 0], transition: { duration: 4, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" } };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0D1B3D] to-[#1A3A73] flex items-start justify-center pt-24 px-6">
      <div className="w-full max-w-7xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Study Card Stacks</h1>
          <p className="text-slate-400">Click a stack to expand cards one-by-one. Click any expanded card to collapse all.</p>
        </div>

        <div className="flex flex-col gap-20">
          {sets.map((set, setIndex) => (
            <div key={set.title} className="relative">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-white">{set.title}</h2>
                <button
                  onClick={() => setExpandedCounts((p) => { const n = [...p]; n[setIndex] = 0; return n; })}
                  className="text-sm text-slate-300/80 hover:text-white"
                >
                  Reset
                </button>
              </div>

              {/* Stack area */}
              <motion.div
                onClick={() => handleStackClick(setIndex)}
                className="relative h-96 w-full rounded-3xl"
                initial={false}
                animate={isStacked(setIndex) ? { scale: 1 } : { scale: 1 }}
              >
                {/* Cards - stacked initially */}
                {set.cards.map((card, i) => {
                  const expandedCount = expandedCounts[setIndex];
                  const isExpanded = i < expandedCount; // cards whose index < expandedCount are in expanded positions

                  // target positions
                  const stackOffsetY = i * 4; // slight offset in stack
                  const stackOffsetX = i * 4;


const isMobile = typeof window !== "undefined" && window.innerWidth < 640;

const expandedX = isMobile ? 20 : 350;
const expandedY = isMobile ? 240 : 0;
const expandedRotate = 0;

                  const cardStyle = {
                    transformStyle: "preserve-3d",
                    WebkitTransformStyle: "preserve-3d",
                  };

                  return (
                    <motion.div
                      key={card.id}
                      // className="absolute left-0 top-0 h-64 w-80 cursor-pointer touch-none"
                      className="absolute left-0 top-0 h-56 w-64 sm:h-64 sm:w-80 cursor-pointer touch-none"

                      style={{ zIndex: 100 + (isExpanded ? i + 100 : 200 - i) }}
                      initial={false}
                      animate={
  isExpanded 
    ? { x: expandedX, y: expandedY, rotate: expandedRotate, scale: 1 }
    : { x: stackOffsetX, y: stackOffsetY, rotate: -2 - i * 0.3, scale: 1 }
}
                      transition={{ ...cardSpring, delay: isExpanded ? i * 0.06 : (set.cards.length - i) * 0.02 }}
                      whileHover={isExpanded ? { rotate: expandedRotate - 3, y: -6, scale: 1.02 } : { rotate: -2 - i * 0.3 - 2, y: -6, scale: 1.01 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isExpanded) {
                          handleExpandedCardClick(setIndex);
                        } else {
                          // clicking a stacked card acts like clicking the stack (advance)
                          handleStackClick(setIndex);
                        }
                      }}
                    >
                      {/* Floating wrapper */}
                      <motion.div
                        animate={floatAnim}
                        className="relative h-full w-full"
                      >
                        {/* Flip container */}
                        <motion.div
                          style={cardStyle}
                          animate={{ rotateY: isExpanded ? 180 : 0 }}
                          transition={{ ...cardSpring, mass: 0.8 }}
                          className="w-full h-full"
                        >
                          {/* FRONT */}
                         <div
  className="absolute inset-0 rounded-3xl p-6 flex flex-col items-center justify-center 
  backdrop-blur-2xl bg-gradient-to-br from-white/10 via-white/5 to-white/10 
  border border-white/20 shadow-[0_0_40px_-5px_rgba(0,255,255,0.25)]
  overflow-hidden ring-1 ring-white/10"
  style={{ backfaceVisibility: "hidden" }}
>
  {/* Inner glow */}
  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br opacity-40 blur-2xl 
  from-white/20 to-transparent" />

  {/* Color overlay */}
  <div className={`absolute inset-0 rounded-3xl opacity-40 blur-xl bg-gradient-to-br ${set.color}`} />

  {/* Icon */}
  <div className="text-6xl mb-4 drop-shadow-[0_5px_15px_rgba(0,0,0,0.4)]">
    {card.icon}
  </div>

  {/* Title */}
  <h3 className="text-2xl font-bold text-white text-center drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
    {card.front}
  </h3>

  {/* Hint */}
  <div className="mt-4 text-slate-300/90 text-sm text-center max-w-[85%]">
    Tap to flip and reveal details
  </div>

  {/* Bottom glow line */}
  <div className={`absolute bottom-2 left-4 right-4 h-1 rounded-full 
    bg-gradient-to-r ${set.color} opacity-90 shadow-[0_0_20px_currentColor]`} 
  />
</div>


                          {/* BACK */}
                         <div
  className="absolute inset-0 rounded-3xl p-6 flex flex-col items-start justify-center
  backdrop-blur-3xl bg-gradient-to-br from-white/10 via-white/5 to-white/10
  border border-white/20 shadow-[0_0_50px_-5px_rgba(0,255,180,0.3)]
  overflow-hidden ring-1 ring-white/10"
  style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
>
  {/* Glow overlay */}
  <div className={`absolute inset-0 rounded-3xl opacity-40 blur-xl bg-gradient-to-br ${set.color}`} />

  <motion.p
    initial={{ opacity: 0, y: 8 }}
    animate={isExpanded ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
    transition={{ duration: 0.45 }}
    className=" absolute inset-0 rounded-3xl p-6 
  flex flex-col items-center justify-center
  text-white font-bold"
  >
    {card.back}
  </motion.p>

  <div className={`absolute bottom-2 left-4 right-4 h-1 rounded-full bg-gradient-to-r 
    ${set.color} opacity-90 shadow-[0_0_25px_currentColor]`} 
  />
</div>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  );
                })}

                {/* subtle indicator when fully expanded */}
                <AnimatePresence>
                  {expandedCounts[setIndex] > 0 && (
                    <motion.div
                      key="info"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute bottom-[-36px] left-0 right-0 text-center"
                    >
                      <span className="px-3 py-1 text-sm rounded-full bg-white/6 text-slate-200">Expanded: {expandedCounts[setIndex]} / {set.cards.length}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
