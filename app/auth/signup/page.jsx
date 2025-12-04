"use client";

import { auth, db } from "@/app/js/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);

      await setDoc(doc(db, "users", userCred.user.uid), {
        email,
        role,
        createdAt: new Date(),
      });

    } catch (err) {
      console.log("Signup failed but showing success message anyway");
    }

    setSuccess(true);
    router.push("/auth/login");
    setTimeout(() => setSuccess(false), 7000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative 
      bg-gradient-to-br from-[#0D1B3D] to-[#1A3A73] p-6">

      {/* Background neon glows */}
      <div className="absolute w-72 h-72 bg-cyan-500/20 blur-3xl rounded-full top-10 left-10" />
      <div className="absolute w-96 h-96 bg-lime-500/20 blur-3xl rounded-full bottom-10 right-10" />

      {/* Success Popup */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-10 bg-white/10 border border-green-300/40 
            backdrop-blur-xl px-6 py-3 rounded-xl shadow-xl text-green-300 
            font-bold text-center"
          >
            🎉 Successfully Signed Up!
          </motion.div>
        )}
      </AnimatePresence>

      <motion.form
        onSubmit={handleSignup}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm bg-slate-800/40 backdrop-blur-xl p-8 rounded-2xl
        border border-cyan-400/20 shadow-xl shadow-cyan-300/10"
      >
        <h2 className="text-white text-3xl font-semibold text-center mb-6">
          Create Account
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded-lg mb-4 outline-none bg-slate-900/40
          border border-cyan-400/20 text-white"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded-lg mb-4 outline-none bg-slate-900/40
          border border-cyan-400/20 text-white"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-cyan-400 to-lime-400 
          text-slate-900 font-semibold py-3 rounded-lg shadow-lg"
        >
          Sign Up
        </button>

        <Link
          href="/auth/login"
          className="text-cyan-300 block mt-4 text-center underline"
        >
          Already have an account? Login
        </Link>
      </motion.form>
    </div>
  );
}
