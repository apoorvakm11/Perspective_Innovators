"use client";
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  const testimonials = [
    {
      name: '  David Foster Wallace  ',
      // role: 'Student, Mexico',
      quote: '  Learning how to think really means learning how to control how you see. ',
      rating: 5,
    },
    {
      name: 'Albert Einstein',
      // role: 'Teacher, Singapore',
      quote: 'Education is not the learning of facts, but the training of the mind to think.',
      rating: 5,
    },
    {
      name: 'Wayne Dyer',
      // role: 'Student, Nigeria',
      quote: 'Change the way you look at things and the things you look at change',
      rating: 5,
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 px-6 bg-slate-900/50">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl md:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="bg-gradient-to-r from-cyan-400 to-lime-300 bg-clip-text text-transparent">
           Inspirational Insights
          </span>
        </motion.h2>

        <div className="relative">
          {/* Testimonial Cards */}
          <div className="relative h-64 md:h-48">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                className="absolute inset-0 p-8 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-cyan-400/30 flex flex-col justify-between"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
              >
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-lg text-slate-200 italic leading-relaxed">
                  "{testimonials[activeIndex].quote}"
                </p>

                {/* Author */}
                <div>
                  <p className="font-semibold text-white">
                    {testimonials[activeIndex].name}
                  </p>
                  <p className="text-sm text-cyan-400">
                    {testimonials[activeIndex].role}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex gap-4 justify-center mt-8">
            <motion.button
              onClick={prevTestimonial}
              className="p-2 rounded-lg bg-slate-800/50 border border-cyan-400/30 hover:border-cyan-400/50 text-cyan-400 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft size={20} />
            </motion.button>

            <div className="flex gap-2 items-center">
              {testimonials.map((_, i) => (
                <motion.button
                  key={i}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === activeIndex ? 'bg-lime-300 w-8' : 'bg-slate-600'
                  }`}
                  onClick={() => setActiveIndex(i)}
                  whileHover={{ scale: 1.2 }}
                />
              ))}
            </div>

            <motion.button
              onClick={nextTestimonial}
              className="p-2 rounded-lg bg-slate-800/50 border border-cyan-400/30 hover:border-cyan-400/50 text-cyan-400 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
