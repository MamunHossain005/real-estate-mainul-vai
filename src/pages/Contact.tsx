import React from 'react';
import { motion } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle,
  Send,
  Building2
} from 'lucide-react';
import ContactForm from '../components/ContactForm';

const Contact: React.FC = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+880 1XXX-XXXXXX', '+880 2-XXXXXXXX'],
      action: () => window.open('tel:+8801XXXXXXXXX'),
      color: 'bg-blue-500'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      details: ['Available 24/7', 'Quick Response'],
      action: () => window.open('https://wa.me/8801XXXXXXXXX'),
      color: 'bg-green-500'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@bdproperties.com', 'sales@bdproperties.com'],
      action: () => window.open('mailto:info@bdproperties.com'),
      color: 'bg-purple-500'
    },
    {
      icon: MapPin,
      title: 'Office Address',
      details: ['House 123, Road 45', 'Gulshan-2, Dhaka-1212'],
      action: () => window.open('https://maps.google.com'),
      color: 'bg-red-500'
    }
  ];

  const officeHours = [
    { day: 'Saturday - Thursday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Friday', hours: '2:00 PM - 6:00 PM' },
    { day: 'Emergency', hours: '24/7 Available' }
  ];

  React.useEffect(() => {
    document.title = 'Contact Us - BD Properties';
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ready to find your dream property? Our expert team is here to help you every step of the way
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-1 space-y-6"
          >
            {/* Contact Methods */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                      onClick={info.action}
                      className="flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200 group"
                    >
                      <div className={`w-12 h-12 ${info.color} rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 group-hover:text-amber-600 transition-colors duration-200">
                          {info.title}
                        </h3>
                        {info.details.map((detail, i) => (
                          <p key={i} className="text-gray-600 text-sm">{detail}</p>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Office Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center mb-4">
                <Clock className="h-6 w-6 text-amber-600 mr-2" />
                <h3 className="text-xl font-semibold text-gray-900">Office Hours</h3>
              </div>
              <div className="space-y-2">
                {officeHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-gray-600">{schedule.day}</span>
                    <span className="font-medium text-gray-900">{schedule.hours}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-6"
            >
              <div className="flex items-center mb-4">
                <Building2 className="h-6 w-6 text-amber-600 mr-2" />
                <h3 className="text-xl font-semibold text-gray-900">BD Properties</h3>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">
                Bangladesh's premier real estate company with over 25 years of experience in 
                delivering exceptional properties and unmatched customer service.
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <ContactForm />
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-16"
        >
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Find Our Office</h2>
            
            {/* Google Maps Embed */}
            <div className="relative h-96 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.0977119194244!2d90.4125181!3d23.7808875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c7a9e6d3cde9%3A0x1f4b7a6a9e5d0de9!2sGulshan%2C%20Dhaka%2C%20Bangladesh!5e0!3m2!1sen!2sbd!4v1635000000000!5m2!1sen!2sbd"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="BD Properties Office Location"
              ></iframe>
              
              {/* Map Overlay */}
              <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 max-w-xs">
                <div className="flex items-center mb-2">
                  <MapPin className="h-5 w-5 text-red-500 mr-2" />
                  <h4 className="font-semibold text-gray-900">Our Location</h4>
                </div>
                <p className="text-sm text-gray-600">
                  House 123, Road 45<br />
                  Gulshan-2, Dhaka-1212<br />
                  Bangladesh
                </p>
              </div>
            </div>

            <div className="mt-6 text-center">
              <p className="text-gray-600 mb-4">
                Visit our office for personalized consultation and to explore our project models
              </p>
              <button
                onClick={() => window.open('https://maps.google.com')}
                className="inline-flex items-center space-x-2 bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors duration-200"
              >
                <MapPin className="h-5 w-5" />
                <span>Get Directions</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Emergency Contact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-8 bg-gradient-to-r from-red-500 to-red-600 rounded-xl shadow-lg p-8 text-white text-center"
        >
          <h2 className="text-2xl font-bold mb-4">Emergency Support</h2>
          <p className="text-red-100 mb-6 max-w-2xl mx-auto">
            For urgent property-related issues or emergencies, our dedicated support team is available 24/7
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+8801XXXXXXXXX"
              className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center space-x-2"
            >
              <Phone className="h-5 w-5" />
              <span>Emergency Hotline</span>
            </a>
            <a
              href="https://wa.me/8801XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors duration-200 flex items-center space-x-2"
            >
              <MessageCircle className="h-5 w-5" />
              <span>WhatsApp Support</span>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;