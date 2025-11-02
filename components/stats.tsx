'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';

export default function Stats() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [counts, setCounts] = useState({
    clients: 0,
    projects: 0,
    staff: 0,
    awards: 0,
  });

  useEffect(() => {
    if (!inView) return;

    const targets = { clients: 14, projects: 49, staff: 49, awards: 4 };
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setCounts({
        clients: Math.floor(targets.clients * progress),
        projects: Math.floor(targets.projects * progress),
        staff: Math.floor(targets.staff * progress),
        awards: Math.floor(targets.awards * progress),
      });

      if (currentStep >= steps) {
        setCounts(targets);
        clearInterval(interval);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [inView]);

  const stats = [
    { label: 'Clients', value: counts.clients, suffix: '+' },
    { label: 'Projects', value: counts.projects, suffix: '+' },
    { label: 'Team Members', value: counts.staff, suffix: '+' },
    { label: 'Awards', value: counts.awards, suffix: '' },
  ];

  return (
    <section
      ref={ref}
      className="py-20 bg-linear-to-br from-primary to-secondary "
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-white text-center mb-16"
        >
          Let's Talk Numbers
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={
                inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }
              }
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="text-center text-white"
            >
              <motion.p
                className="text-5xl sm:text-6xl font-bold mb-2"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : { opacity: 0 }}
              >
                {stat.value}
                {stat.suffix}
              </motion.p>
              <p className="text-lg opacity-90">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
