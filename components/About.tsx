'use client';

import { motion } from 'framer-motion';
import { Palette, Pencil, Smartphone, Sparkles, Image } from 'lucide-react';

export default function About() {
  const skills = [
    {
      icon: Palette,
      title: 'Branding',
      description: 'Complete brand identity systems from logo to brand guidelines',
    },
    {
      icon: Pencil,
      title: 'Poster Design',
      description: 'Eye-catching posters that tell powerful stories',
    },
    {
      icon: Image,
      title: 'Banner Design',
      description: 'Professional banners for businesses and events',
    },
    {
      icon: Smartphone,
      title: 'Social Media Design',
      description: 'Engaging content for all social platforms',
    },
    {
      icon: Sparkles,
      title: 'Thumbnail Design',
      description: 'Compelling thumbnails that boost click-through rates',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="about" className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl md:text-6xl font-heading font-bold text-white mb-4">
            About Me
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Passionate about creating designs that not only look beautiful but also drive results for businesses and creators.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4"
        >
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="group p-6 rounded-xl bg-white/5 border border-white/10 hover:border-[#7c3aed]/50 cursor-pointer transition-all duration-300"
              >
                <div className="mb-4 inline-block p-3 rounded-lg bg-[#7c3aed]/10 group-hover:bg-[#7c3aed]/20 transition-all">
                  <Icon className="w-6 h-6 text-[#7c3aed]" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-white mb-2">
                  {skill.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {skill.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-xl glass border-white/10"
        >
          <p className="text-lg text-white/80 leading-relaxed">
            With expertise in modern design trends and a deep understanding of what makes designs effective, I help local businesses, startups, and creators stand out in their markets. Whether you need a complete branding overhaul or a single impactful design, I&apos;m here to deliver quality work that exceeds expectations.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
