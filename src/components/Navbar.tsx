import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Phone, Building2, ChevronDown } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();
  const servicesRef = useRef<HTMLDivElement>(null);
  
  // WhatsApp configuration
  const WHATSAPP_NUMBER = '8801344655726'; // Replace with your actual number
  const DEFAULT_MESSAGE = 'Hello! I am interested in your real estate services.';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    // Close dropdown when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(event.target as Node)) {
        setIsServicesOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close services dropdown when route changes
  useEffect(() => {
    setIsServicesOpen(false);
  }, [location.pathname]);

  const navItems = [
    { path: '/', label: 'Home' },
    { 
      path: '/services', 
      label: 'Services',
      subItems: [
        { path: '/services/residential', label: 'Residential Properties' },
        { path: '/services/commercial', label: 'Commercial Spaces' },
        { path: '/services/management', label: 'Property Management' },
        { path: '/services/investment', label: 'Investment Consulting' },
        { path: '/services/legal', label: 'Legal Services' },
        { path: '/services/interior', label: 'Interior Design' },
      ]
    },
    { path: '/projects', label: 'Projects' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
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

  const toggleServicesDropdown = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsServicesOpen(!isServicesOpen);
  };

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2">
            <Building2 className="h-8 w-8 text-amber-600" />
            <span className="text-2xl font-bold text-gray-900">
              BD Properties
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              item.subItems ? (
                <div key={item.path} ref={servicesRef} className="relative">
                  <button
                    onClick={toggleServicesDropdown}
                    className={`flex items-center space-x-1 text-gray-700 hover:text-amber-600 transition-colors duration-200 font-medium ${
                      location.pathname.startsWith(item.path) ? 'text-amber-600' : ''
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute left-0 mt-2 w-56 bg-white rounded-lg shadow-lg py-2 z-10"
                    >
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          onClick={() => setIsServicesOpen(false)}
                          className={`block px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-600 ${
                            location.pathname === subItem.path ? 'bg-amber-50 text-amber-600' : ''
                          }`}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative text-gray-700 hover:text-amber-600 transition-colors duration-200 font-medium ${
                    location.pathname === item.path ? 'text-amber-600' : ''
                  }`}
                >
                  {item.label}
                  {location.pathname === item.path && (
                    <motion.div
                      layoutId="underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-amber-600"
                    />
                  )}
                </Link>
              )
            ))}
            <button
              onClick={handleWhatsAppWithPageContext}
              className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200 transform hover:scale-105"
              title="Chat with us on WhatsApp"
            >
              <Phone className="h-4 w-4" />
              <span>WhatsApp</span>
            </button>
          </div>
          
          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        <motion.div
          className={`md:hidden ${isOpen ? 'block' : 'hidden'}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: isOpen ? 1 : 0, y: isOpen ? 0 : -20 }}
          transition={{ duration: 0.2 }}
        >
          <div className="pb-4 space-y-2 bg-white rounded-lg shadow-lg mt-2 p-4">
            {navItems.map((item) => (
              item.subItems ? (
                <div key={item.path} className="space-y-1">
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsServicesOpen(!isServicesOpen);
                    }}
                    className={`w-full flex justify-between items-center py-2 px-4 rounded-lg text-gray-700 hover:bg-gray-100 font-medium ${
                      location.pathname.startsWith(item.path) ? 'bg-amber-50 text-amber-600' : ''
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isServicesOpen && (
                    <div className="ml-4 space-y-1">
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.path}
                          to={subItem.path}
                          onClick={() => {
                            setIsOpen(false);
                            setIsServicesOpen(false);
                          }}
                          className={`block py-2 px-4 rounded-lg text-gray-700 hover:bg-gray-100 font-medium ${
                            location.pathname === subItem.path ? 'bg-amber-50 text-amber-600' : ''
                          }`}
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block py-2 px-4 rounded-lg text-gray-700 hover:bg-gray-100 font-medium ${
                    location.pathname === item.path ? 'bg-amber-50 text-amber-600' : ''
                  }`}
                >
                  {item.label}
                </Link>
              )
            ))}
            <button
              onClick={() => {
                handleWhatsAppWithPageContext();
                setIsOpen(false);
              }}
              className="w-full flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200"
              title="Chat with us on WhatsApp"
            >
              <Phone className="h-4 w-4" />
              <span>WhatsApp</span>
            </button>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;