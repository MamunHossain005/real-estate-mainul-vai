import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Shield, Eye, Lock, Users, FileText, Phone, Mail, MapPin } from 'lucide-react';
import type { Variants } from 'framer-motion';

const PrivacyPolicy = () => {
  const [activeSection, setActiveSection] = useState<number | null>(null);

  const toggleSection = (index : number) : void => {
    setActiveSection(activeSection === index ? null : index);
  };

  const containerVariants : Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants : Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const sections = [
    {
      icon: <Eye className="w-6 h-6" />,
      title: "Information We Collect",
      content: (
        <div className="space-y-6">
          <p className="text-gray-700 leading-relaxed">
            We collect various types of information to provide you with exceptional real estate services and ensure smooth transactions.
          </p>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <h4 className="font-semibold text-blue-900 mb-3">Personal Information</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Full name and contact details</li>
                <li>• Email address and phone number</li>
                <li>• Mailing and property addresses</li>
                <li>• Date of birth and identification</li>
              </ul>
            </div>
            
            <div className="bg-green-50 p-4 rounded-xl border border-green-100">
              <h4 className="font-semibold text-green-900 mb-3">Financial Information</h4>
              <ul className="text-sm text-green-800 space-y-1">
                <li>• Income and employment details</li>
                <li>• Credit score and financial history</li>
                <li>• Pre-approval documentation</li>
                <li>• Transaction records</li>
              </ul>
            </div>
            
            <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
              <h4 className="font-semibold text-purple-900 mb-3">Property Preferences</h4>
              <ul className="text-sm text-purple-800 space-y-1">
                <li>• Desired locations and price ranges</li>
                <li>• Property type preferences</li>
                <li>• Timeline for buying/selling</li>
                <li>• Specific requirements</li>
              </ul>
            </div>
            
            <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
              <h4 className="font-semibold text-orange-900 mb-3">Digital Information</h4>
              <ul className="text-sm text-orange-800 space-y-1">
                <li>• Website usage and cookies</li>
                <li>• IP address and device info</li>
                <li>• Search history and preferences</li>
                <li>• Communication records</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "How We Use Your Information",
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            Your information helps us provide personalized real estate services and maintain the highest standards of professional service.
          </p>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-700"><strong>Property Matching:</strong> To find properties that match your specific needs and preferences</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-700"><strong>Transaction Processing:</strong> To facilitate property purchases, sales, and rental agreements</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-700"><strong>Communication:</strong> To keep you updated on market trends, new listings, and transaction progress</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <p className="text-gray-700"><strong>Legal Compliance:</strong> To meet regulatory requirements and industry standards</p>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Information Sharing & Disclosure",
      content: (
        <div className="space-y-4">
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <h4 className="font-semibold text-red-900 mb-2">We Never Sell Your Personal Information</h4>
            <p className="text-red-800 text-sm">Your privacy is not for sale. We do not and will not sell your personal information to third parties for marketing purposes.</p>
          </div>
          
          <p className="text-gray-700">We may share your information only in these specific circumstances:</p>
          
          <div className="space-y-3">
            <div className="border-l-4 border-blue-500 pl-4">
              <h5 className="font-semibold text-gray-900">Service Providers</h5>
              <p className="text-gray-700 text-sm">With mortgage lenders, inspectors, attorneys, and other professionals involved in your transaction</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <h5 className="font-semibold text-gray-900">Legal Requirements</h5>
              <p className="text-gray-700 text-sm">When required by law, court order, or government regulation</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h5 className="font-semibold text-gray-900">Business Partners</h5>
              <p className="text-gray-700 text-sm">With trusted partners who assist in providing our services, under strict confidentiality agreements</p>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Data Security & Protection",
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            We implement industry-leading security measures to protect your sensitive information from unauthorized access, alteration, or disclosure.
          </p>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <h5 className="font-semibold text-blue-900 mb-2">Encryption</h5>
              <p className="text-blue-800 text-sm">All data transmitted is encrypted using industry-standard SSL/TLS protocols</p>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h5 className="font-semibold text-green-900 mb-2">Secure Storage</h5>
              <p className="text-green-800 text-sm">Data stored on secure servers with restricted access and regular backups</p>
            </div>
            
            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
              <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h5 className="font-semibold text-purple-900 mb-2">Access Control</h5>
              <p className="text-purple-800 text-sm">Strict employee access controls and regular security audits</p>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Your Rights & Choices",
      content: (
        <div className="space-y-4">
          <p className="text-gray-700 leading-relaxed">
            You have important rights regarding your personal information. We respect these rights and make it easy for you to exercise them.
          </p>
          
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-xl">
              <h5 className="font-semibold text-gray-900 mb-2">Access & Correction</h5>
              <p className="text-gray-700 text-sm">Request access to your personal information and correct any inaccuracies</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-xl">
              <h5 className="font-semibold text-gray-900 mb-2">Data Portability</h5>
              <p className="text-gray-700 text-sm">Receive a copy of your data in a structured, machine-readable format</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-xl">
              <h5 className="font-semibold text-gray-900 mb-2">Marketing Preferences</h5>
              <p className="text-gray-700 text-sm">Opt out of marketing communications while still receiving transaction-related updates</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-xl">
              <h5 className="font-semibold text-gray-900 mb-2">Data Deletion</h5>
              <p className="text-gray-700 text-sm">Request deletion of your personal information, subject to legal retention requirements</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50"
    >
      {/* Header */}
      <motion.div
        variants={itemVariants}
        className="bg-gradient-to-r from-blue-600 via-blue-700 to-purple-700 text-white"
      >
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl mb-6"
          >
            <Shield className="w-10 h-10 text-white" />
          </motion.div>
          
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Privacy Policy
          </motion.h1>
          
          <motion.p
            variants={itemVariants}
            className="text-xl text-blue-100 max-w-2xl mx-auto"
          >
            Your privacy is our priority. Learn how we protect and handle your personal information.
          </motion.p>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Last Updated */}
        <motion.div
          variants={itemVariants}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8"
        >
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <p className="text-gray-600">
              <span className="font-semibold text-gray-900">Last Updated:</span> August 10, 2025
            </p>
          </div>
        </motion.div>

        {/* Introduction */}
        <motion.div
          variants={itemVariants}
          className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Introduction</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            At Premier Realty Group, we are committed to protecting your privacy and ensuring the security of your personal information. 
            This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our real estate services, 
            visit our website, or interact with us in any capacity.
          </p>
          
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Your Privacy Matters</h3>
                <p className="text-gray-700 text-sm">
                  We understand that buying, selling, or renting property involves sharing sensitive personal and financial information. 
                  We take this responsibility seriously and have implemented comprehensive measures to protect your data.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Expandable Sections */}
        <div className="space-y-4">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => toggleSection(index)}
                className="w-full px-8 py-6 flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white">
                    {section.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 text-left">
                    {section.title}
                  </h3>
                </div>
                
                <motion.div
                  animate={{ rotate: activeSection === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-6 h-6 text-gray-400" />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {activeSection === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="border-t border-gray-100"
                  >
                    <div className="px-8 py-6">
                      {section.content}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact Information */}
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-white p-8 mt-12"
        >
          <h2 className="text-2xl font-bold mb-6">Contact Us About Privacy</h2>
          <p className="text-blue-100 mb-6">
            If you have questions about this Privacy Policy or how we handle your personal information, 
            please don't hesitate to contact us.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold">Phone</p>
                <p className="text-blue-100 text-sm">(555) 123-4567</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-blue-100 text-sm">privacy@premierrealty.com</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold">Address</p>
                <p className="text-blue-100 text-sm">123 Real Estate Ave</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          variants={itemVariants}
          className="text-center py-8 mt-12 border-t border-gray-200"
        >
          <p className="text-gray-600">
            © 2025 Premier Realty Group. All rights reserved. 
            <span className="mx-2">•</span>
            <button className="text-blue-600 hover:text-blue-700 transition-colors">
              Terms of Service
            </button>
            <span className="mx-2">•</span>
            <button className="text-blue-600 hover:text-blue-700 transition-colors">
              Cookie Policy
            </button>
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default PrivacyPolicy;