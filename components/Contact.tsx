'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, DollarSign, Zap } from 'lucide-react';
import emailjs from '@emailjs/browser';

const WA_BASE_URL = 'https://wa.me/918530231730';

const EMAILJS_ENABLED = true;



export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    projectType: '',
    budget: '',
    description: '',
  });

  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successOpen, setSuccessOpen] = useState(false);
  

  // Keep submitted values temporarily so WhatsApp action can still generate the message after clearing.
  const [submittedSnapshot, setSubmittedSnapshot] = useState(formData);

  

  const emailServiceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const emailTemplateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const emailPublicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  // TEMP DEBUG: verify what the browser bundle sees.
  console.log('EmailJS envs:', {
    serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
    templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
    publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
  });


  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // WhatsApp prefill format (as required)
  const buildWhatsAppText = (data: typeof formData) => {
    const message = [
      'Hello Rajsab,',
      '',
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `WhatsApp: ${data.whatsapp}`,
      `Project Type: ${data.projectType}`,
      `Budget: ${data.budget}`,
      '',
      'Project Description:',
      data.description,
      '',
      'I would like to discuss this project.',
    ].join('\n');

    return encodeURIComponent(message);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const { name, email, whatsapp, projectType, budget, description } = formData;

    // Basic front-end validation.
    if (!name || !email || !projectType || !budget || !description) {
      setErrorMessage('Please fill out all required fields.');
      return;
    }

    setIsSending(true);

    const snapshot = { ...formData };
    setSubmittedSnapshot(snapshot);

    if (!EMAILJS_ENABLED) {
      // Production requirement says do not remove EmailJS; this flag is just a guard.
      setIsSending(false);
      setSuccessOpen(true);
      setFormData({
        name: '',
        email: '',
        whatsapp: '',
        projectType: '',
        budget: '',
        description: '',
      });
      return;
    }

    if (!emailServiceId || !emailTemplateId || !emailPublicKey) {
      setIsSending(false);
      setErrorMessage(
        'EmailJS config missing. Check Netlify environment variables (SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY).'
      );
      return;
    }

    try {
      await emailjs.send(
        emailServiceId,
        emailTemplateId,
        {
          name,
          email,
          whatsapp,
          projectType,
          budget,
          description,
        },
        emailPublicKey
      );

      setFormData({
        name: '',
        email: '',
        whatsapp: '',
        projectType: '',
        budget: '',
        description: '',
      });
      setSuccessOpen(true);
    } catch (err) {
      // Keep all entered data intact.
      console.error('EmailJS send failed', err);
      setErrorMessage(
        'Failed to send your inquiry. Please try again or contact me directly via WhatsApp.'
      );
    } finally {
      setIsSending(false);
    }
  };

  const projectTypes = [
    'Logo Design',
    'Social Media Design',
    'Banner Design',
    'Poster Design',
    'Book Cover Design',
    'Restaurant Menu Design',
    'Branding Package',
    'Custom Design',
    'Other',
  ];

  const budgetRanges = [
    'Under ₹1,000',
    '₹1,000 - ₹3,000',
    '₹3,000 - ₹5,000',
    '₹5,000 - ₹10,000',
    '₹10,000+',
  ];

  return (
    <section id="contact" className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl md:text-6xl font-heading font-bold text-white mb-4">
            Let&apos;s Collaborate
          </h2>
          <p className="text-lg text-white/70">
            Have a project in mind? Fill out the form below and let&apos;s discuss your creative needs.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="glass p-8 md:p-12 rounded-2xl"
          aria-busy={isSending}
        >
          {/* Name and Email Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-heading font-semibold text-white mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/50 focus:outline-none focus:border-[#7c3aed]/50 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-heading font-semibold text-white mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/50 focus:outline-none focus:border-[#7c3aed]/50 transition-all"
                required
              />
            </div>
          </div>

          {/* WhatsApp and Project Type Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-heading font-semibold text-white mb-2 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                WhatsApp Number
              </label>
              <input
                type="tel"
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleChange}
                placeholder="+1 234 567 8900"
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/50 focus:outline-none focus:border-[#7c3aed]/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-heading font-semibold text-white mb-2 flex items-center gap-2">
                <Zap className="w-4 h-4" />
                Project Type
              </label>
              <select
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#7c3aed]/50 transition-all appearance-none"
                style={{
                  backgroundColor: '#2e2d2d',
                  color: '#ffffff',
                  zIndex: 50,
                }}
                required
              >
                <option value="">Select a project type</option>
                {projectTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Budget Row */}
          <div className="mb-6">
            <label className="block text-sm font-heading font-semibold text-white mb-2 flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              Budget Range
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {budgetRanges.map((range) => (
                <button
                  key={range}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, budget: range }))}
                  className={`px-4 py-2 rounded-lg font-heading text-sm transition-all ${
                    formData.budget === range
                      ? 'bg-[#7c3aed] text-white border border-[#7c3aed]'
                      : 'bg-white/5 border border-white/10 text-white hover:border-[#7c3aed]/50'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <label className="block text-sm font-heading font-semibold text-white mb-2 flex items-center gap-2">
              <Mail className="w-4 h-4" />
              Project Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Tell me about your project, ideas, and goals..."
              rows={5}
              className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/50 focus:outline-none focus:border-[#7c3aed]/50 transition-all resize-none"
              required
            />
          </div>

          {/* Error message */}
          {errorMessage ? (
            <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-200 text-sm">
              {errorMessage}
            </div>
          ) : null}

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isSending}
            className="w-full px-8 py-4 bg-[#7c3aed] text-white rounded-lg font-heading font-semibold hover:bg-[#6d28d9] transition-all disabled:opacity-50"
          >
            {isSending ? 'Sending...' : 'Send Message'}
          </motion.button>

          <p className="sr-only" aria-live="polite">
            {isSending ? 'Sending message...' : ''}
          </p>
        </motion.form>

        {/* Success Modal */}
        {successOpen ? (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            <div
              className="absolute inset-0 bg-black/70"
              onClick={() => setSuccessOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-lg rounded-2xl glass p-6 md:p-8"
            >
              <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-3">
                Thank you! Your project inquiry has been sent successfully.
              </h3>
              <p className="text-white/70 text-sm md:text-base mb-6">
                We’ll get back to you shortly.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSuccessOpen(false);
                    window.open(
                      `${WA_BASE_URL}?text=${buildWhatsAppText(submittedSnapshot)}`,
                      '_blank'
                    );
                  }}
                  className="inline-flex justify-center items-center w-full sm:flex-1 px-6 py-3 bg-[#7c3aed] text-white rounded-lg font-heading font-semibold hover:bg-[#6d28d9] transition-all"
                >
                  Continue on WhatsApp
                </button>

                <button
                  type="button"
                  onClick={() => setSuccessOpen(false)}
                  className="inline-flex justify-center items-center w-full sm:flex-1 px-6 py-3 bg-white/5 border border-white/10 text-white rounded-lg font-heading font-semibold hover:border-[#7c3aed]/50 transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        ) : null}

        {/* Quick Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="p-6 rounded-lg bg-white/5 border border-white/10 text-center">
            <Mail className="w-6 h-6 text-[#7c3aed] mx-auto mb-3" />
            <h3 className="font-heading font-semibold text-white mb-1">Email</h3>
            <p className="text-white/70">
              <a
                href="mailto:rajasabsayyed123@gmail.com"
                className="hover:text-white transition-colors"
              >
                rajasabsayyed123@gmail.com
              </a>
            </p>
          </div>
          <div className="p-6 rounded-lg bg-white/5 border border-white/10 text-center">
            <MessageSquare className="w-6 h-6 text-[#7c3aed] mx-auto mb-3" />
            <h3 className="font-heading font-semibold text-white mb-1">WhatsApp</h3>
            <p className="text-white/70">+91 8530231730</p>
          </div>
          <div className="p-6 rounded-lg bg-white/5 border border-white/10 text-center">
            <Zap className="w-6 h-6 text-[#7c3aed] mx-auto mb-3" />
            <h3 className="font-heading font-semibold text-white mb-1">Response Time</h3>
            <p className="text-white/70">Within 24 hours</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

