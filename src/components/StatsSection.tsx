import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { Building, Users, Award, MapPin } from 'lucide-react';

// Custom IncrementNumber component to replace react-increment-number
const IncrementNumber: React.FC<{
  start: boolean;
  end: number;
  duration: number;
  delay: number;
  formatValue: (value: number) => string;
  className?: string;
}> = ({ start, end, duration, delay, formatValue, className = '' }) => {
  const [value, setValue] = useState(0);
  const startTimeRef = useRef<number | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (!start) return;

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp + delay * 1000;
      }

      const elapsed = timestamp - startTimeRef.current;
      
      if (elapsed < 0) {
        // Still in delay period
        animationRef.current = requestAnimationFrame(animate);
        return;
      }

      const progress = Math.min(elapsed / (duration * 1000), 1);
      
      // Easing function for smooth animation
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      setValue(Math.floor(easeProgress * end));

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [start, end, duration, delay]);

  return (
    <span className={className}>
      {formatValue(value)}
    </span>
  );
};

const StatsSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    {
      icon: Building,
      value: '50+',
      label: 'Projects Completed',
      description: 'Successfully delivered premium properties'
    },
    {
      icon: Users,
      value: '5000+',
      label: 'Happy Clients',
      description: 'Families living their dream lifestyle'
    },
    {
      icon: Award,
      value: '25+',
      label: 'Years Experience',
      description: 'Decades of excellence in real estate'
    },
    {
      icon: MapPin,
      value: '15+',
      label: 'Prime Locations',
      description: 'Strategic properties across Bangladesh'
    }
  ];

  // Parse value string to extract number and suffix
  const parseValue = (value: string): { number: number, suffix: string } => {
    const match = value.match(/^(\d+)([^\d]*)$/);
    if (match) {
      return {
        number: parseInt(match[1], 10),
        suffix: match[2]
      };
    }
    return {
      number: parseInt(value, 10),
      suffix: ''
    };
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="py-16 bg-gray-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Track Record Speaks
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Two decades of excellence in delivering exceptional real estate solutions across Bangladesh
          </p>
        </motion.div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const { number, suffix } = parseValue(stat.value);
            
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-center group"
              >
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-600 transition-colors duration-300">
                  <Icon className="h-8 w-8 text-amber-600 group-hover:text-white transition-colors duration-300" />
                </div>
                
                <motion.div
                  initial={{ scale: 0.5 }}
                  animate={isInView ? { scale: 1 } : { scale: 0.5 }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  className="text-4xl font-bold text-gray-900 mb-2"
                >
                  <IncrementNumber
                    start={isInView}
                    end={number}
                    duration={2}
                    delay={index * 0.2}
                    formatValue={(value) => {
                      // Format number with commas and add suffix
                      return `${value.toLocaleString()}${suffix}`;
                    }}
                    className="inline-block"
                  />
                </motion.div>
                
                <h4 className="text-xl font-semibold text-gray-800 mb-2">
                  {stat.label}
                </h4>
                
                <p className="text-gray-600">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;