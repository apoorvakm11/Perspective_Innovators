"use client";

import { auth } from "@/app/js/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState(false);

  const router = useRouter();

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        router.push("/StudyCards");
      }, 2000);

    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-[#0D1B3D] to-[#1A3A73] p-6">

      {/* Neon radial glow circles */}
      <div className="absolute w-72 h-72 rounded-full bg-cyan-500/20 blur-3xl top-20 left-10"></div>
      <div className="absolute w-96 h-96 rounded-full bg-lime-500/20 blur-3xl bottom-10 right-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm bg-slate-800/40 backdrop-blur-xl 
        p-8 rounded-2xl border border-cyan-400/20 shadow-xl shadow-cyan-300/10"
      >
        <h2 className="text-white text-3xl font-semibold text-center mb-6">
          Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded-lg mb-4 outline-none bg-slate-900/40 
          border border-cyan-400/20 text-white"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded-lg mb-4 outline-none bg-slate-900/40 
          border border-cyan-400/20 text-white"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-gradient-to-r from-cyan-400 to-lime-400 
          text-slate-900 font-semibold py-3 rounded-lg shadow-lg"
        >
          Login
        </button>

        {/* Success message BELOW the form */}
        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-6 bg-white/10 border border-green-400/40 
              backdrop-blur-xl px-4 py-3 rounded-xl text-green-300 
              font-bold text-center"
            >
              ✅ Logged in successfully!
            </motion.div>
          )}
        </AnimatePresence>

        <Link
          href="/auth/signup"
          className="text-cyan-300 block mt-4 text-center underline"
        >
          Don’t have an account? Sign Up
        </Link>
      </motion.div>
    </div>
  );
}
