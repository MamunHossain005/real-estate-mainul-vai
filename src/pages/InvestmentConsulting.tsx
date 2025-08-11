import React, { useState, useEffect } from 'react';
import { ChevronRight, TrendingUp, Shield, Award, BarChart3, DollarSign, MapPin, Phone, Mail, Calendar } from 'lucide-react';

const InvestmentConsultingPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('residential');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const services = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Market Analysis",
      description: "Deep dive into local market trends, pricing patterns, and investment opportunities with our proprietary analytics."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Risk Assessment",
      description: "Comprehensive risk evaluation and mitigation strategies to protect and maximize your real estate investments."
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Portfolio Management",
      description: "Strategic portfolio optimization and diversification across different property types and markets."
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: "ROI Optimization",
      description: "Maximize returns through strategic property selection, financing optimization, and value-add opportunities."
    }
  ];

  const stats = [
    { value: "$2.5B+", label: "Assets Under Management" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "15+", label: "Years Experience" },
    { value: "500+", label: "Successful Investments" }
  ];

  const portfolioTypes = {
    residential: [
      { name: "Luxury Condos", roi: "12-18%", risk: "Medium" },
      { name: "Single Family Homes", roi: "8-14%", risk: "Low" },
      { name: "Multi-Family Units", roi: "10-16%", risk: "Medium" }
    ],
    commercial: [
      { name: "Office Buildings", roi: "15-22%", risk: "High" },
      { name: "Retail Spaces", roi: "12-18%", risk: "Medium" },
      { name: "Industrial Properties", roi: "10-16%", risk: "Medium" }
    ],
    mixed: [
      { name: "Mixed-Use Developments", roi: "14-20%", risk: "High" },
      { name: "REIT Portfolios", roi: "8-12%", risk: "Low" },
      { name: "International Properties", roi: "16-25%", risk: "High" }
    ]
  };

  return (
    <div className="min-h-screen mt-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-purple-900/20"></div>
        <div className="relative container mx-auto px-6 py-24">
          <div 
            className={`max-w-4xl mx-auto text-center transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <div className="inline-flex items-center px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-300 text-sm font-medium mb-6">
              <Award className="w-4 h-4 mr-2" />
              Award-Winning Investment Consulting
            </div>
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Maximize Your
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Real Estate</span>
              <br />Returns
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-3xl mx-auto">
              Partner with industry experts who've generated over $2.5B in real estate value. 
              We transform market insights into profitable investment strategies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center">
                Start Your Investment Journey
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-slate-600 text-slate-300 hover:border-blue-500 hover:text-blue-300 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:bg-blue-500/5">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-purple-500/10 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-16 h-16 bg-green-500/10 rounded-full blur-xl animate-pulse delay-500"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-slate-700/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className={`text-center transform transition-all duration-700 delay-${index * 200} ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-slate-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Comprehensive Investment
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Solutions</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Our full-service approach ensures every aspect of your real estate investment strategy is optimized for maximum returns.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className={`group bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 hover:bg-slate-800/70 transition-all duration-500 hover:scale-105 hover:shadow-2xl transform ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="text-blue-400 mb-6 group-hover:text-blue-300 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-slate-300 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Types Section */}
      <section className="py-24 bg-slate-800/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Investment
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Opportunities</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-12">
              Explore diverse investment options across different property types and risk profiles.
            </p>

            {/* Tab Navigation */}
            <div className="flex justify-center mb-12">
              <div className="bg-slate-800/50 p-2 rounded-full border border-slate-700/50">
                {Object.keys(portfolioTypes).map((type) => (
                  <button
                    key={type}
                    onClick={() => setActiveTab(type)}
                    className={`px-6 py-3 rounded-full font-medium transition-all duration-300 capitalize ${
                      activeTab === type
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Portfolio Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {portfolioTypes[activeTab as keyof typeof portfolioTypes].map((item, index) => (
              <div 
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105"
              >
                <h3 className="text-xl font-bold text-white mb-4">{item.name}</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Expected ROI</span>
                    <span className="text-green-400 font-semibold">{item.roi}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Risk Level</span>
                    <span className={`font-semibold ${
                      item.risk === 'Low' ? 'text-green-400' : 
                      item.risk === 'Medium' ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {item.risk}
                    </span>
                  </div>
                </div>
                <button className="w-full mt-6 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 text-blue-300 py-3 rounded-lg font-medium hover:bg-gradient-to-r hover:from-blue-600/30 hover:to-purple-600/30 transition-all duration-300">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="relative container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Build Your
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Investment Empire?</span>
          </h2>
          <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto">
            Join hundreds of successful investors who trust us with their real estate portfolios. 
            Schedule your personalized consultation today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center max-w-2xl mx-auto">
            <div className="flex items-center text-slate-300 bg-slate-800/50 px-6 py-3 rounded-full">
              <Phone className="w-5 h-5 mr-3 text-blue-400" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center text-slate-300 bg-slate-800/50 px-6 py-3 rounded-full">
              <Mail className="w-5 h-5 mr-3 text-blue-400" />
              <span>invest@yourcompany.com</span>
            </div>
          </div>

          <button className="mt-8 group bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center mx-auto">
            <Calendar className="mr-3 w-5 h-5" />
            Book Free Consultation
            <ChevronRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Your Real Estate Company</h3>
              <p className="text-slate-400 leading-relaxed">
                Transforming real estate investments through data-driven insights and expert consultation.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Services</h4>
              <ul className="space-y-2 text-slate-400">
                <li>Market Analysis</li>
                <li>Portfolio Management</li>
                <li>Risk Assessment</li>
                <li>Investment Strategy</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
              <div className="space-y-2 text-slate-400">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>123 Investment Ave, Finance City</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>invest@yourcompany.com</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-700/50 mt-12 pt-8 text-center text-slate-400">
            <p>&copy; 2025 Your Real Estate Company. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default InvestmentConsultingPage;