"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-lg border-b border-white/10">
      
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-lime-300 bg-clip-text text-transparent"
        >
          Perspective Innovators
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-slate-200 font-medium">
          <Link href="/" className="hover:text-cyan-300 transition">Home</Link>
          <Link href="/About" className="hover:text-cyan-300 transition">About</Link>        
          <Link href="/StudyCards" className="hover:text-cyan-300 transition">Study Cards</Link>
          <Link href="/Stories" className="hover:text-cyan-300 transition">Entry Lab</Link>
          <Link href="/workshops" className="hover:text-cyan-300 transition">Parents</Link>
           <Link href="/Students" className="hover:text-cyan-300 transition">Students</Link>
          <Link href="/contact" className="hover:text-cyan-300 transition">Schools</Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-black/60 backdrop-blur-xl border-t border-white/10 px-6 pb-6 pt-2 flex flex-col gap-4"
          >
           {/* Mobile Links */}
<Link
  href="/"
  onClick={() => setOpen(false)}
  className="text-white text-lg hover:text-cyan-300"
>
  Home
</Link>

<Link
  href="/About"
  onClick={() => setOpen(false)}
  className="text-white text-lg hover:text-cyan-300"
>
  About
</Link>

<Link
  href="/StudyCards"
  onClick={() => setOpen(false)}
  className="text-white text-lg hover:text-cyan-300"
>
  Study Cards
</Link>

<Link
  href="/Stories"
  onClick={() => setOpen(false)}
  className="text-white text-lg hover:text-cyan-300"
>
  Entry Lab
</Link>

<Link
  href="/workshops"
  onClick={() => setOpen(false)}
  className="text-white text-lg hover:text-cyan-300"
>
  Parents
</Link>

<Link
  href="/Students"
  onClick={() => setOpen(false)}
  className="text-white text-lg hover:text-cyan-300"
>
  Students
</Link>

<Link
  href="/contact"
  onClick={() => setOpen(false)}
  className="text-white text-lg hover:text-cyan-300"
>
  Schools
</Link>

          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
}
