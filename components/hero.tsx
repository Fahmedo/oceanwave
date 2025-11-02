'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'Machinery and equipment repair',
      subtitle:
        'ervicing and repairing pumps, winches, cranes, and hydraulic systems.',
      image: '/modern-marine-vessel-ship-ocean.jpg',
      color: 'from-emerald-600 to-teal-600',
    },
    {
      title: 'Hull inspection and repair',
      subtitle: `Services include welding, steelwork, fabrication, and plate replacement to fix corrosion, cracks, or other damage to the ship's body.`,
      image: '/industrial-oil-gas-platform-offshore.jpg',
      color: 'from-teal-600 to-cyan-600',
    },
    {
      title: 'Emergency repairs',
      subtitle:
        '24/7 on-site or on-voyage repair services for unexpected breakdowns.',
      image: '/cargo-ship-maritime-logistics-port.jpg',
      color: 'from-cyan-600 to-blue-600',
    },
    {
      title: 'Crew and vessel management',
      subtitle: '',
      image: '/officials.jpg',
      color: 'from-blue-600 to-indigo-600',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <AnimatePresence mode="wait">
        {slides.map(
          (slide, index) =>
            index === currentSlide && (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0"
              >
                {/* Background Image */}
                <motion.img
                  src={slide.image}
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 8 }}
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/50 to-black/70" />
              </motion.div>
            )
        )}
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <AnimatePresence mode="wait">
          {slides.map(
            (slide, index) =>
              index === currentSlide && (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.6 }}
                >
                  <motion.div className="mb-6">
                    <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md text-white rounded-full text-sm font-medium border border-white/20">
                      ✨ Marine Support Services
                    </span>
                  </motion.div>

                  <motion.h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
                    {slide.title}
                  </motion.h1>

                  <motion.p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto mb-8">
                    {slide.subtitle}
                  </motion.p>
                </motion.div>
              )
          )}
        </AnimatePresence>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={prevSlide}
          className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
        >
          ←
        </motion.button>

        <div className="flex gap-2">
          {slides.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-8' : 'bg-white/40 w-2'
              }`}
              whileHover={{ scale: 1.2 }}
            />
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={nextSlide}
          className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white/30 transition-colors"
        >
          →
        </motion.button>
      </div>
    </section>
  );
}
