'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ZoomIn, X } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  images?: string[]; // optional gallery images for modal
}


function GridGallery({
  projectId,
  title,
  images,
  isModalOpen,
}: {
  projectId: number;
  title: string;
  images: string[];
  isModalOpen: boolean;
}) {
  // Autoplay only for 2+ images.
  const hasMultiple = images.length > 1;
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!hasMultiple) return;
    if (prefersReducedMotion) return;
    if (isModalOpen) return;
    if (isPaused) return;

    const t = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => window.clearInterval(t);
  }, [hasMultiple, prefersReducedMotion, isModalOpen, isPaused, images.length]);


  if (!hasMultiple) return null;

  return (
    <div
      className="relative w-full h-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      aria-label={`Image preview: ${title}`}
    >

      {images.map((src, idx) => (
        <Image
          key={src + idx}
          src={src}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={
            idx === activeIndex
              ? 'object-contain w-full h-full bg-transparent opacity-100 transition-opacity duration-500'
              : 'object-contain w-full h-full bg-transparent opacity-0 transition-opacity duration-500'
          }
          priority={projectId === 9 && idx === 0}
        />
      ))}

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {images.map((_, idx) => (
          <span
            key={idx}
            className={
              idx === activeIndex
                ? 'w-2.5 h-2.5 rounded-full bg-[#7c3aed] opacity-90'
                : 'w-2.5 h-2.5 rounded-full bg-white/40 opacity-70'
            }
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  );
}

function ProjectModalViewer({
  project,
  prefersReducedMotion,
}: {
  project: Project;
  prefersReducedMotion: boolean;
}) {
  const images = useMemo(() => {
    const extra = Array.isArray(project.images) ? project.images : [];
    const extrasValid = extra.filter(Boolean);
    return extrasValid.length > 0 ? [project.image, ...extrasValid] : [project.image];
  }, [project.image, project.images]);

  const hasMultiple = images.length > 1;
  const [activeIndex, setActiveIndex] = useState(0);

  // Keep current image visible until user changes it.
  // Reset only when a *different* project is opened.
  useEffect(() => {
    setActiveIndex(0);
  }, [project.id]);


  const goPrev = () => {
    if (!hasMultiple) return;
    setActiveIndex((p) => (p - 1 + images.length) % images.length);
  };

  const goNext = () => {
    if (!hasMultiple) return;
    setActiveIndex((p) => (p + 1) % images.length);
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasMultiple, images.length]);


  return (
    <div className="relative w-full max-h-[60vh] flex items-center justify-center">
      <div className="relative w-full h-[40vh] sm:h-[45vh] md:h-[50vh]">
        <Image
          src={images[activeIndex]}
          alt={project.title}
          sizes="(max-width: 768px) 100vw, 900px"
          className="object-contain"
          priority
          fill
        />

        {/* Manual nav (only if 2+ images) */}
        {hasMultiple ? (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-black/50 hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c3aed] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-black/50 hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c3aed] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              ›
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to image ${idx + 1}`}
                  aria-pressed={idx === activeIndex}
                  onClick={() => setActiveIndex(idx)}
                  className={
                    idx === activeIndex
                      ? 'w-2.5 h-2.5 rounded-full bg-[#7c3aed] opacity-90'
                      : 'w-2.5 h-2.5 rounded-full bg-white/40 opacity-70'
                  }
                />
              ))}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Used by GridGallery to stop all autoplay when modal opens.
  // (We pass this down as a prop instead of relying on DOM attributes.)

  const previouslyFocusedEl = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;

  const isModalOpen = selectedProject !== null;

  const getGalleryImages = (project: Project) => {
    const extra = Array.isArray(project.images) ? project.images : [];

    const extrasValid = extra.filter(Boolean);

    // Gallery contract:
    // - If project has extra images (2+ total), return [featured, ...extras]
    // - If no extras, return [featured] (single-image mode)
    return extrasValid.length > 0 ? [project.image, ...extrasValid] : [project.image];
  };


  useEffect(() => {
    if (!selectedProject) return;

    previouslyFocusedEl.current = document.activeElement as HTMLElement | null;
    requestAnimationFrame(() => closeButtonRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSelectedProject(null);
        return;
      }

      if (e.key !== 'Tab') return;

      const dialog = document.getElementById('project-modal-dialog');
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute('disabled') && !el.getAttribute('aria-hidden'));

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    };


    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previouslyFocusedEl.current?.focus?.();
    };
  }, [selectedProject]);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Logo Design Collection',
      category: 'Branding',
      image: '/portfolio/logo 1.png',
      images: [
        '/portfolio/logo 2.png',
        '/portfolio/logo 3.png',
      ],
      description:
        'A collection of custom logo concepts created for startups, local businesses, restaurants, and personal brands with a focus on identity, scalability, and recognition.',
    },
    {
      id: 2,
      title: 'Restaurant Grand Opening Banner',
      category: 'Local Business',
      image: '/portfolio/restaurant.png',
      description:
        'Professional banner design for a restaurant grand opening campaign focused on attracting customers through promotional offers and strong visual branding.',
    },
    
    {
      id: 3,
      title: 'Travel Agency Advertisement',
      category: 'Local Business',
      image: '/portfolio/trip.png',
      images: [
              '/portfolio/trip 2.png',
      ],
      description:
        'Captivating travel promotion advertisement designed to showcase destinations, travel packages, and seasonal offers.',
    },
    {
      id: 4,
      title: 'Gym Membership Promotion',
      category: 'Local Business',
      image: '/portfolio/gym.png',
      description:
        'Eye-catching promotional design for a fitness center membership campaign highlighting offers, motivation, and customer engagement.',
    },
    {
      id: 5,
      title: 'Restaurant Menu Design',
      category: 'Local Business',
      image: '/portfolio/menu.png',
      description:
        'Modern restaurant menu design focused on readability, branding consistency, and effective presentation of food offerings.',
    },
    {
      id: 6,
      title: 'Tech Conference Poster',
      category: 'Professional & Tech',
      image: '/portfolio/Cs.png',
      description:
        'Modern poster design for a technology conference event featuring professional branding, event information, and a clean visual hierarchy.',
    },
    {
      id: 7,
      title: 'Startup Hiring Banner',
      category: 'Professional & Tech',
      image: '/portfolio/hiring.png',
      description:
        'Recruitment campaign banner designed for a growing tech startup, highlighting open positions, benefits, and application information.',
    },
    {
      id: 8,
      title: 'Coffee Shop Instagram Campaign',
      category: 'Social Media',
      image: '/portfolio/coffee.png',
      description:
        'Instagram-optimized content designed for a coffee shop brand to promote products, offers, and customer engagement.',
    },
    {
      id: 9,
      title: 'Book Cover Design',
      category: 'Publishing & Print Design',
      image: '/portfolio/cover 2.png',
      images: [
              '/portfolio/cover 1.png',
      ],
      description:
        'Professional book cover design created to capture the essence of a story through compelling typography, imagery, and visual storytelling.',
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="portfolio"
      className="py-20 px-6 relative scroll-mt-24"
    >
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
            Featured Work
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            A showcase of recent projects that demonstrate my design expertise across various industries and mediums.
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => {
            const galleryImages = getGalleryImages(project);
            const hasMultipleImages = galleryImages.length > 1;

            return (
              <motion.button
                key={project.id}
                type="button"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedProject(project)}
                className="group relative overflow-hidden rounded-xl h-80 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c3aed] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <div className="absolute inset-0">
                  {hasMultipleImages ? (
                    <GridGallery
                      projectId={project.id}
                      title={project.title}
                      images={galleryImages}
                      isModalOpen={selectedProject !== null}
                    />
                  ) : (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain w-full h-full bg-transparent group-hover:scale-105 transition-transform duration-500"
                      priority={project.id === 9}
                    />
                  )}
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-lg font-heading font-semibold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/70 mb-4">{project.category}</p>
                  <div className="flex items-center gap-2 text-[#7c3aed]">
                    <ZoomIn className="w-4 h-4" />
                    <span>View Project</span>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#7c3aed]/80 text-white text-xs font-heading font-semibold">
                  {project.category}
                </div>
              </motion.button>
            );
          })}
        </motion.div>


      </div>

      {/* Modal */}
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          role="presentation"
        >
          <motion.div
            initial={{ scale: prefersReducedMotion ? 1 : 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: prefersReducedMotion ? 1 : 0.98, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#1a1a1a] rounded-xl max-w-2xl w-full border border-white/10 overflow-hidden max-h-[90vh]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            id="project-modal-dialog"
          >
            {/* Featured preview (adaptive sizing, but capped so it never dominates the modal) */}
            <ProjectModalViewer project={selectedProject} prefersReducedMotion={prefersReducedMotion} />



            {/* Sticky close button */}
            <button
              ref={closeButtonRef}
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-black/50 hover:bg-black/70 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7c3aed] focus-visible:ring-offset-2 focus-visible:ring-offset-black z-10"
              aria-label="Close project details"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Scrollable content area */}
            <div className="p-8 overflow-auto">
              <span className="inline-block px-3 py-1 rounded-full bg-[#7c3aed]/20 border border-[#7c3aed]/50 text-[#7c3aed] text-xs font-heading font-semibold mb-4">
                {selectedProject.category}
              </span>
              <h3 id="project-modal-title" className="text-3xl font-heading font-bold text-white mb-4">
                {selectedProject.title}
              </h3>

              <p className="text-white/70 mb-6 leading-relaxed">
                {selectedProject.description}
              </p>
              <button
                type="button"
                className="px-6 py-2 bg-[#7c3aed] text-white rounded-lg hover:bg-[#6d28d9] transition-all"
                onClick={() => {
                  if (typeof window === 'undefined') return;

                  // 1) Close modal
                  setSelectedProject(null);

                  // 2) Smooth scroll + 3) Focus Name field after scroll.
                  window.setTimeout(() => {
                    const contactEl = document.getElementById('contact');
                    contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });

                    // Focus the first field of the contact form (Name input)
                    const nameInput = document.querySelector<HTMLInputElement>(
                      '#contact input[name="name"]'
                    );
                    nameInput?.focus?.();
                  }, 0);
                }}
              >
                Interested? Contact Me
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
