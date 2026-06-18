'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-6 relative overflow-hidden"
    >
      {/* Background Gradient Elements */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-[#7c3aed]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#7c3aed]/5 rounded-full blur-3xl" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        {/* Subtitle Badge */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-block px-4 py-2 rounded-full bg-white/5 border border-[#7c3aed]/30 text-sm text-white/80">
            ✨ Welcome to my creative space
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-8xl font-heading font-bold text-white mb-6 leading-tight"
        >
          Rajsab Sayyed
        </motion.h1>

        {/* Subheading */}
        <motion.h2
          variants={itemVariants}
          className="text-2xl md:text-3xl font-heading font-light text-white/60 mb-8"
        >
          Graphic Designer & Creative Developer
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          I create stunning visual identities through banners, posters, branding, social media creatives, and digital experiences. Let&apos;s bring your ideas to life with design that captivates and converts.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            type="button"
            onClick={() => {
              if (typeof window === 'undefined') return;
              const el = document.getElementById('portfolio');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="px-8 py-4 bg-[#7c3aed] text-white rounded-lg font-heading font-semibold hover:bg-[#6d28d9] transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            View Portfolio
          </button>
          <button
            type="button"
            onClick={() => {
              if (typeof window === 'undefined') return;
              const el = document.getElementById('contact');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            className="px-8 py-4 border-2 border-white/20 text-white rounded-lg font-heading font-semibold hover:bg-white/5 transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            Hire Me Now
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="w-6 h-6 text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
