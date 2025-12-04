"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function IntroAnimation() {
  const [showTagline, setShowTagline] = useState(false);
  const [orbPositions, setOrbPositions] = useState([]);
  const [typedText, setTypedText] = useState("");
const fullText = "A Passion Project";

// Show tagline after 1s
useEffect(() => {
  const timer = setTimeout(() => setShowTagline(true), 1000);
  return () => clearTimeout(timer);
}, []);


useEffect(() => {
  if (!showTagline) return;

  let index = 0;
  const interval = setInterval(() => {
    setTypedText(fullText.slice(0, index + 1));
    index++;
    if (index === fullText.length) clearInterval(interval);
  }, 100); // typing speed

  return () => clearInterval(interval);
}, [showTagline]);

  // Generate orb positions on client only
  useEffect(() => {
    const positions = [];
    const radius = 70; // distance from tree center
    const centerX = 100;
    const centerY = 60;
    const numOrbs = 6;

    for (let i = 0; i < numOrbs; i++) {
      const angle = (i / numOrbs) * Math.PI * 2;
      positions.push({
        cx: centerX + Math.cos(angle) * radius,
        cy: centerY + Math.sin(angle) * radius,
      });
    }
    setOrbPositions(positions);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 bg-gradient-to-br from-[#0D1B3D] to-[#1A3A73] flex items-center justify-center z-50"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative flex flex-col items-center gap-8">
        <motion.div
          className="relative"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <svg width="200" height="200" viewBox="0 0 200 200" className="mx-auto drop-shadow-2xl">
            {orbPositions.map((pos, i) => (
              <motion.circle
                key={i}
                cx={pos.cx}
                cy={pos.cy}
                r="8"
                fill="#bef264"
                opacity="0.8"
                initial={{ r: 0, opacity: 0 }}
                animate={{ r: 8, opacity: 0.8 }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.8 }}
                filter="drop-shadow(0 0 10px #bef264)"
              />
            ))}

            {/* Tree trunk */}
            <path d="M 90 120 L 110 120 L 105 180 L 95 180 Z" fill="#d2691e" opacity="0.9" />

            {/* Tree roots */}
            <path
              d="M 95 180 Q 80 200 70 200 M 105 180 Q 120 200 130 200 M 100 180 L 100 195"
              stroke="#d2691e"
              strokeWidth="4"
              fill="none"
              opacity="0.7"
            />
          </svg>
        </motion.div>

        <motion.h1
          className="text-5xl font-bold text-center bg-gradient-to-r from-cyan-400 via-lime-300 to-cyan-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Perspective Innovators
        </motion.h1>
        {showTagline && (
  <motion.p
    className="text-xl md:text-2xl text-lime-200 mt-2 font-medium tracking-wide"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1 }}
  >
    {typedText}
  </motion.p>
)}

      </div>
    </motion.div>
  );
}
