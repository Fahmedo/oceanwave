'use client';

import { motion } from 'framer-motion';
import { Anchor, Zap, Shield, Truck } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const services = [
    {
      title: '⁠Machinery and equipment repair',
      description:
        'Servicing and repairing pumps, winches, cranes, and hydraulic systems.',
      image: '/marine-logistics-cargo-handling.jpg',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      title: 'Emergency repairs',
      description:
        '24/7 on-site or on-voyage repair services for unexpected breakdowns.',
      image: '/oil-gas-crude-evacuation-industrial.jpg',
      color: 'from-teal-500 to-cyan-600',
    },
    {
      title: '⁠Crew and vessel management',
      description:
        'Comprehensive management of ships and crew, ensuring safe, efficient, and compliant operations.',
      image: '/vessel-charter-maritime-shipping.jpg',
      color: 'from-cyan-500 to-blue-600',
    },
    {
      title: 'THull inspection and repair',
      description: `Services include welding, steelwork, fabrication, and plate replacement to fix corrosion, cracks, or other damage to the ship's body.`,
      image: '/professional-operations-management-team.jpg',
      color: 'from-blue-500 to-indigo-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="services" ref={ref} className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className=" mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Our <span className="text-emerald-600">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl ">
            Comprehensive marine and logistics solutions designed to meet
            international standards
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6"
        >
          {services.map((service, i) => {
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-card border border-border rounded-2xl overflow-hidden hover:border-emerald-500/50 transition-all group"
              >
                {/* Image Container */}
                <div className="relative h-72 overflow-hidden bg-muted">
                  <motion.img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.4 }}
                  />
                  <div
                    className={`absolute inset-0 bg-linear-to-br ${service.color} opacity-0 group-hover:opacity-20 transition-opacity`}
                  />
                </div>

                {/* Content */}
                <div className="p-8">
                  {/* <motion.div
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    className={`w-14 h-14 bg-linear-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:shadow-lg transition-shadow`}
                  ></motion.div> */}
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
