import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import StatsSection from '../components/StatsSection';
import ProjectCard from '../components/ProjectCard';
import { 
  ArrowRight, 
  Star, 
  CheckCircle, 
  ChevronLeft, 
  ChevronRight,
  Home as HomeIcon,
  Building2,
  Settings,
  TrendingUp,
  FileText,
  Palette
} from 'lucide-react';
import projectsData from '../data/projects.json';

const Home: React.FC = () => {
  const latestProjects = projectsData.slice(0, 3);
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayInterval = useRef<number | null>(null);

  // WhatsApp configuration
  const WHATSAPP_NUMBER = '8801344655726'; // Replace with your actual number
  const DEFAULT_MESSAGE = 'Hello! I am interested in your real estate services.';

  const features = [
    {
      title: 'Prime Locations',
      description: 'Properties in Bangladesh\'s most prestigious and well-connected areas'
    },
    {
      title: 'World-Class Amenities',
      description: 'Modern facilities designed for comfort and luxury living'
    },
    {
      title: 'Quality Construction',
      description: 'Built with premium materials and attention to every detail'
    },
    {
      title: '24/7 Support',
      description: 'Dedicated customer service and property management support'
    }
  ];

  const services = [
    {
      id: 1,
      title: 'Residential Properties',
      description: 'Find your perfect home with our extensive collection of apartments, villas, and residential complexes in prime locations.',
      icon: HomeIcon,
      link: '/services/residential',
      features: ['Modern Apartments', 'Luxury Villas', 'Gated Communities', 'Family-Friendly Areas']
    },
    {
      id: 2,
      title: 'Commercial Spaces',
      description: 'Premium office spaces, retail outlets, and commercial properties designed for business success and growth.',
      icon: Building2,
      link: '/services/commercial',
      features: ['Office Buildings', 'Retail Spaces', 'Warehouses', 'Business Centers']
    },
    {
      id: 3,
      title: 'Property Management',
      description: 'Comprehensive property management services to maintain and maximize the value of your real estate investments.',
      icon: Settings,
      link: '/services/management',
      features: ['Maintenance Services', 'Tenant Management', 'Rent Collection', '24/7 Support']
    },
    {
      id: 4,
      title: 'Investment Consulting',
      description: 'Expert guidance on real estate investments with market analysis and strategic planning for optimal returns.',
      icon: TrendingUp,
      link: '/services/investment',
      features: ['Market Analysis', 'Investment Planning', 'ROI Optimization', 'Risk Assessment']
    },
    {
      id: 5,
      title: 'Legal Services',
      description: 'Complete legal assistance for property transactions, documentation, and regulatory compliance.',
      icon: FileText,
      link: '/services/legal',
      features: ['Documentation', 'Legal Compliance', 'Transaction Support', 'Property Verification']
    },
    {
      id: 6,
      title: 'Interior Design',
      description: 'Transform your space with our professional interior design services tailored to your lifestyle and preferences.',
      icon: Palette,
      link: '/services/interior',
      features: ['Custom Design', 'Space Planning', 'Furniture Selection', 'Project Management']
    }
  ];

  const testimonials = [
    {
      name: 'Ahmed Rahman',
      location: 'Dhaka Heights Premium',
      rating: 5,
      text: 'Exceptional service and beautiful property. The team was professional throughout the entire process.'
    },
    {
      name: 'Fatima Khan',
      location: 'Green Valley Residencia',
      rating: 5,
      text: 'Living here has been a dream come true. The eco-friendly features and community are amazing.'
    },
    {
      name: 'Mohammad Ali',
      location: 'Business Bay Tower',
      rating: 5,
      text: 'Perfect location for our business. The facilities and infrastructure exceed expectations.'
    }
  ];

  const handleWhatsApp = (customMessage?: string) => {
    const message = customMessage || DEFAULT_MESSAGE;
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    // Open WhatsApp in a new tab/window
    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
  };

  const handleWhatsAppWithPageContext = () => {
    let contextMessage = DEFAULT_MESSAGE;
    
    // Customize message based on current page
    switch (location.pathname) {
      case '/':
        contextMessage = 'Hello! I visited your homepage and I am interested in your real estate services.';
        break;
      case '/services':
        contextMessage = 'Hello! I am interested in learning more about your real estate services.';
        break;
      case '/services/residential':
        contextMessage = 'Hello! I am interested in your residential property services.';
        break;
      case '/services/commercial':
        contextMessage = 'Hello! I am interested in your commercial space services.';
        break;
      case '/services/management':
        contextMessage = 'Hello! I am interested in your property management services.';
        break;
      case '/services/investment':
        contextMessage = 'Hello! I am interested in your investment consulting services.';
        break;
      case '/services/legal':
        contextMessage = 'Hello! I am interested in your legal services for real estate.';
        break;
      case '/services/interior':
        contextMessage = 'Hello! I am interested in your interior design services.';
        break;
      case '/projects':
        contextMessage = 'Hello! I am interested in learning more about your real estate projects.';
        break;
      case '/about':
        contextMessage = 'Hello! I read about your company and would like to know more about your services.';
        break;
      case '/contact':
        contextMessage = 'Hello! I would like to get in touch regarding your real estate services.';
        break;
      default:
        contextMessage = DEFAULT_MESSAGE;
    }
    
    handleWhatsApp(contextMessage);
  };

  // Auto-play functionality
  const startAutoPlay = () => {
    if (autoPlayInterval.current) clearInterval(autoPlayInterval.current);
    
    autoPlayInterval.current = setInterval(() => {
      if (isAutoPlaying) {
        setCurrentServiceIndex(prev => {
          const nextIndex = prev + 1;
          return nextIndex >= services.length ? 0 : nextIndex;
        });
      }
    }, 3000); // Change card every 3 seconds
  };

  const stopAutoPlay = () => {
    if (autoPlayInterval.current) {
      clearInterval(autoPlayInterval.current);
      autoPlayInterval.current = null;
    }
  };

  // Start auto-play on component mount
  useEffect(() => {
    if (isAutoPlaying) {
      startAutoPlay();
    }

    return () => {
      stopAutoPlay();
    };
  }, [isAutoPlaying]);

  // Services Carousel Navigation
  const scrollToService = (direction: 'left' | 'right') => {
    // Stop auto-play when user manually navigates
    setIsAutoPlaying(false);
    stopAutoPlay();
    
    if (direction === 'left') {
      setCurrentServiceIndex(prev => prev === 0 ? services.length - 1 : prev - 1);
    } else {
      setCurrentServiceIndex(prev => prev === services.length - 1 ? 0 : prev + 1);
    }

    // Resume auto-play after 5 seconds
    setTimeout(() => {
      setIsAutoPlaying(true);
    }, 5000);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Stats Section */}
      <StatsSection />

      {/* Services Carousel Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Premium Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Comprehensive real estate solutions tailored to meet all your property needs
            </p>
          </motion.div>

          {/* Services Carousel - Single Card Display */}
          <div className="relative">
            {/* Card Container with Background */}
            <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-4 sm:p-8 mx-auto max-w-2xl shadow-2xl border border-white/20">
              <div className="flex justify-center">
                <motion.div
                  key={currentServiceIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ 
                    duration: 0.6,
                    ease: [0.25, 0.46, 0.45, 0.94]
                  }}
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="w-full bg-white rounded-2xl shadow-lg overflow-hidden group"
                >
                  {(() => {
                    const service = services[currentServiceIndex];
                    const IconComponent = service.icon;
                    return (
                      <div className="p-8">
                        <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                          <IconComponent className="h-8 w-8 text-white" />
                        </div>
                        
                        <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-amber-600 transition-colors duration-300">
                          {service.title}
                        </h3>
                        
                        <p className="text-gray-600 mb-6 leading-relaxed">
                          {service.description}
                        </p>
                        
                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">
                            Key Features
                          </h4>
                          <ul className="space-y-2">
                            {service.features.map((feature, idx) => (
                              <li key={idx} className="flex items-center text-sm text-gray-600">
                                <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <Link
                          to={service.link}
                          className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-600 to-amber-700 text-white px-6 py-3 rounded-lg font-semibold hover:from-amber-700 hover:to-amber-800 transition-all duration-200 group w-full justify-center"
                        >
                          <span>Learn More</span>
                          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
                        </Link>
                      </div>
                    );
                  })()}
                </motion.div>
              </div>
              
              {/* Arrow Navigation at Bottom */}
              <div className="flex justify-center items-center gap-6 mt-8">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => scrollToService('left')}
                  className="w-14 h-14 bg-amber-600 text-white rounded-full flex items-center justify-center hover:bg-amber-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <ChevronLeft className="h-6 w-6" />
                </motion.button>
                
                <div className="flex items-center space-x-2 text-sm font-medium text-gray-600">
                  <span>{currentServiceIndex + 1}</span>
                  <span>of</span>
                  <span>{services.length}</span>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => scrollToService('right')}
                  className="w-14 h-14 bg-amber-600 text-white rounded-full flex items-center justify-center hover:bg-amber-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <ChevronRight className="h-6 w-6" />
                </motion.button>
              </div>
            </div>
          </div>

          {/* View All Services Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/services"
              className="inline-flex items-center space-x-2 bg-gray-900 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-all duration-200 group"
            >
              <span>View All Services</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose BD Properties?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We deliver exceptional real estate solutions with unmatched quality and service
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-600 transition-colors duration-300">
                  <CheckCircle className="h-8 w-8 text-amber-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Projects Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Latest Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our newest developments featuring modern design and premium amenities
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {latestProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link
              to="/projects"
              className="inline-flex items-center space-x-2 bg-amber-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-amber-700 transition-all duration-200 group"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hear from satisfied property owners who chose BD Properties
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-6 rounded-xl"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Find Your Dream Property?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Contact our expert team today and let us help you discover the perfect property for your needs
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="bg-amber-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-amber-700 transition-all duration-200"
              >
                Get In Touch
              </Link>
              <button
                onClick={handleWhatsAppWithPageContext}
                className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-all duration-200"
              >
                WhatsApp Now
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;