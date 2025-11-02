'use client';

import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };
  const visionStatements = [
    'To be the benchmark for excellence in the ship repair industry, defined by our cutting-edge technology, highly skilled workforce, and an unwavering dedication to providing efficient, transparent, and value-added solutions that exceed client expectations.',
    'To excel as the most trusted partner for ship owners and operators, delivering prompt, reliable, and high-quality maintenance and repair services that minimize downtime and enhance the profi``bility of their vessels.',
    `To be the world's leading provider of ship repair and marine services, recognized for unparalleled quality, technical expertise, and a commitment to safety and environmental sustainability, driven by continuous innovation and customer-centric solutions.`,
  ];

  const services = [
    'Marine Logistics & Support Services',
    'Crude Evacuation Concept & Development',
    'Ancillary Products & Services',
    'Vessel Charter',
    'Turnkey Services',
  ];

  return (
    <section id="about" ref={ref} className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl sm:text-5xl font-bold mb-6"
            >
              About <span className="text-emerald-600">Oceanwave</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground mb-6 leading-relaxed"
            >
              At{' '}
              <span className="font-bold">
                OCEANWAVE MARITIME COMPANY LIMITED
              </span>
              , we understand that vessel downtime is costly. That’s why we
              bring our world-class repair services directly to you, wherever
              you are. Our team of experienced workforce is available 24/7, 365
              days a year, for emergency and scheduled repairs, in port or while
              your vessel is underway. We pride ourselves on our problem-solving
              capabilities. When traditional dry docking is not an option.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg text-muted-foreground mb-8 leading-relaxed"
            >
              <span className="font-bold">
                OCEANWAVE MARITIME COMPANY LIMITED
              </span>{' '}
              provides a reliable, high-quality alternative that ensures your
              vessel remains operational. We are your agile partner, dedicated
              to keeping your fleet running smoothly and your business moving
              forward.
            </motion.p>

            {/* <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="space-y-3 mb-8"
            >
              {services.map((service, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  <span className="text-foreground font-medium">{service}</span>
                </motion.div>
              ))}
            </motion.div> */}

            <motion.div variants={itemVariants} className="space-y-4">
              <div>
                <h3 className="font-bold text-lg mb-2">Mission</h3>
                <p className="text-muted-foreground">
                  To employ the highest level of skilled and knowledgeable
                  tradespeople to ensure customers receive the highest quality
                  of work
                </p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Vision</h3>
                <ul className="space-y-4">
                  {visionStatements.map((statement, index) => (
                    <li key={index} className="flex space-x-2">
                      {/* <span className="font-bold text-4xl mr-2">
                        {index + 1}.
                      </span> */}
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                      <span className="text-muted-foreground">
                        {statement}{' '}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
          <div className="space-y-18">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
              transition={{ duration: 0.8 }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
            >
              <motion.img
                src="/man-at-work1.jpg"
                alt="oceanwave Team"
                className="w-full h-full object-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
              transition={{ duration: 0.8 }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
            >
              <motion.img
                src="/man-at-work2.jpg"
                alt="oceanwave Team"
                className="w-full h-full object-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
