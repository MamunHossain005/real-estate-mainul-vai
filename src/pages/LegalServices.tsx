import React, { useState, useEffect } from 'react';
import { 
  Scale, 
  Shield, 
  Users, 
  Award, 
  ChevronRight, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Home,
  Car,
  Building,
  Heart,
  Gavel,
  Star
} from 'lucide-react';

const LegalServicesPage: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeService, setActiveService] = useState('corporate');
  const [selectedTestimonial, setSelectedTestimonial] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const practiceAreas = [
    {
      id: 'corporate',
      icon: <Building className="w-8 h-8" />,
      title: 'Corporate Law',
      description: 'Business formation, contracts, mergers & acquisitions, compliance',
      cases: '500+ Cases',
      successRate: '95%'
    },
    {
      id: 'family',
      icon: <Heart className="w-8 h-8" />,
      title: 'Family Law',
      description: 'Divorce, custody, adoption, domestic relations',
      cases: '800+ Cases',
      successRate: '92%'
    },
    {
      id: 'criminal',
      icon: <Gavel className="w-8 h-8" />,
      title: 'Criminal Defense',
      description: 'DUI, white collar crime, felonies, misdemeanors',
      cases: '1200+ Cases',
      successRate: '88%'
    },
    {
      id: 'personal',
      icon: <Car className="w-8 h-8" />,
      title: 'Personal Injury',
      description: 'Auto accidents, medical malpractice, workplace injuries',
      cases: '600+ Cases',
      successRate: '94%'
    },
    {
      id: 'real-estate',
      icon: <Home className="w-8 h-8" />,
      title: 'Real Estate',
      description: 'Property transactions, landlord-tenant, zoning issues',
      cases: '400+ Cases',
      successRate: '97%'
    },
    {
      id: 'immigration',
      icon: <Users className="w-8 h-8" />,
      title: 'Immigration',
      description: 'Visas, citizenship, asylum, deportation defense',
      cases: '700+ Cases',
      successRate: '90%'
    }
  ];

  const stats = [
    { value: '25+', label: 'Years Experience' },
    { value: '4000+', label: 'Cases Won' },
    { value: '99%', label: 'Client Satisfaction' },
    { value: '$50M+', label: 'Client Settlements' }
  ];

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Business Owner',
      content: 'Their corporate law expertise saved my company during a complex merger. Professional, knowledgeable, and always available.',
      rating: 5,
      case: 'Corporate Law'
    },
    {
      name: 'Michael Rodriguez',
      role: 'Father of Two',
      content: 'The family law team helped me through a difficult custody battle with compassion and skill. I got to keep my children.',
      rating: 5,
      case: 'Family Law'
    },
    {
      name: 'Jennifer Adams',
      role: 'Accident Victim',
      content: 'After my car accident, they fought for every penny I deserved. The settlement exceeded my expectations by far.',
      rating: 5,
      case: 'Personal Injury'
    }
  ];

  const whyChooseUs = [
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Award-Winning Attorneys',
      description: 'Recognized by state bar associations and legal publications'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: '24/7 Availability',
      description: 'Emergency legal support when you need it most'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Proven Track Record',
      description: 'Over 25 years of successful case outcomes'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Personalized Service',
      description: 'Every client receives individual attention and custom strategies'
    }
  ];

  return (
    <div className="min-h-screen mt-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/10 to-blue-800/20"></div>
        <div className="relative container mx-auto px-6 py-24">
          <div 
            className={`max-w-4xl mx-auto text-center transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <div className="inline-flex items-center px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-300 text-sm font-medium mb-6">
              <Scale className="w-4 h-4 mr-2" />
              Trusted Legal Advocates Since 1998
            </div>
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Justice
              <span className="bg-gradient-to-r from-amber-400 to-blue-400 bg-clip-text text-transparent"> Delivered</span>
              <br />With Excellence
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed max-w-3xl mx-auto">
              When legal challenges arise, you need experienced attorneys who fight for your rights. 
              We've successfully resolved over 4,000 cases with unwavering dedication to justice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center">
                Free Legal Consultation
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="border-2 border-slate-600 text-slate-300 hover:border-amber-500 hover:text-amber-300 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:bg-amber-500/5">
                Call (555) LAW-HELP
              </button>
            </div>
          </div>
        </div>
        {/* Floating Legal Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-amber-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-blue-500/10 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-16 h-16 bg-green-500/10 rounded-full blur-xl animate-pulse delay-500"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-y border-slate-700/50 bg-slate-800/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className={`text-center transform transition-all duration-700 delay-${index * 200} ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
              >
                <div className="text-4xl md:text-5xl font-bold text-white mb-2 bg-gradient-to-r from-amber-400 to-blue-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-slate-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Areas Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our
              <span className="bg-gradient-to-r from-amber-400 to-blue-400 bg-clip-text text-transparent"> Practice Areas</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Comprehensive legal services across multiple practice areas with proven expertise and successful outcomes.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practiceAreas.map((area, index) => (
              <div 
                key={area.id}
                className={`group bg-slate-800/50 backdrop-blur-sm border rounded-2xl p-8 hover:bg-slate-800/70 transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer transform ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                } ${activeService === area.id ? 'border-amber-500/50' : 'border-slate-700/50'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
                onClick={() => setActiveService(area.id)}
              >
                <div className={`mb-6 group-hover:text-amber-300 transition-colors ${activeService === area.id ? 'text-amber-400' : 'text-amber-400'}`}>
                  {area.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{area.title}</h3>
                <p className="text-slate-300 leading-relaxed mb-6">{area.description}</p>
                <div className="flex justify-between text-sm">
                  <span className="text-green-400 font-semibold">{area.cases}</span>
                  <span className="text-blue-400 font-semibold">{area.successRate} Success</span>
                </div>
                <button className="w-full mt-4 bg-gradient-to-r from-amber-600/20 to-blue-600/20 border border-amber-500/30 text-amber-300 py-3 rounded-lg font-medium hover:bg-gradient-to-r hover:from-amber-600/30 hover:to-blue-600/30 transition-all duration-300">
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-slate-800/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Why Choose
              <span className="bg-gradient-to-r from-amber-400 to-blue-400 bg-clip-text text-transparent"> Our Firm</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((reason, index) => (
              <div 
                key={index}
                className="text-center group"
              >
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-8 hover:bg-slate-800/70 transition-all duration-300 hover:scale-105">
                  <div className="text-amber-400 mb-6 flex justify-center group-hover:text-amber-300 transition-colors">
                    {reason.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{reason.title}</h3>
                  <p className="text-slate-300 leading-relaxed">{reason.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Client
              <span className="bg-gradient-to-r from-amber-400 to-blue-400 bg-clip-text text-transparent"> Success Stories</span>
            </h2>
            <p className="text-xl text-slate-300">Real results from real clients</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[selectedTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-amber-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-xl text-slate-200 italic mb-6 leading-relaxed">
                  "{testimonials[selectedTestimonial].content}"
                </blockquote>
                <div>
                  <div className="font-bold text-white text-lg">{testimonials[selectedTestimonial].name}</div>
                  <div className="text-slate-400">{testimonials[selectedTestimonial].role}</div>
                  <div className="text-amber-400 text-sm mt-1">{testimonials[selectedTestimonial].case}</div>
                </div>
              </div>
              
              <div className="flex justify-center space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      selectedTestimonial === index ? 'bg-amber-400' : 'bg-slate-600 hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Legal Help Section */}
      <section className="py-24 bg-gradient-to-r from-red-900/20 to-orange-900/20 border-y border-red-800/30">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-full text-red-300 text-sm font-medium mb-6">
              <Clock className="w-4 h-4 mr-2" />
              24/7 Emergency Legal Support
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Need Immediate
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent"> Legal Help?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Legal emergencies don't wait for business hours. Our experienced attorneys are available 24/7 
              for urgent legal matters including arrests, accidents, and time-sensitive legal issues.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <a 
                href="tel:+15555291357" 
                className="group bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center"
              >
                <Phone className="mr-3 w-5 h-5" />
                Call Now: (555) 529-1357
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Schedule Your
                <span className="bg-gradient-to-r from-amber-400 to-blue-400 bg-clip-text text-transparent"> Consultation</span>
              </h2>
              <p className="text-xl text-slate-300">
                Free initial consultation to discuss your legal needs and options
              </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Get Started Today</h3>
                <form>
                  <div className="mb-6">
                    <label className="block text-slate-300 text-sm font-medium mb-2">Phone</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-amber-500 focus:outline-none transition-colors"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div className="mb-6">
                    <label className="block text-slate-300 text-sm font-medium mb-2">Legal Issue</label>
                    <select className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:border-amber-500 focus:outline-none transition-colors">
                      <option value="">Select a practice area</option>
                      <option value="corporate">Corporate Law</option>
                      <option value="family">Family Law</option>
                      <option value="criminal">Criminal Defense</option>
                      <option value="personal">Personal Injury</option>
                      <option value="real-estate">Real Estate</option>
                      <option value="immigration">Immigration</option>
                    </select>
                  </div>
                  <div className="mb-6">
                    <label className="block text-slate-300 text-sm font-medium mb-2">Brief Description</label>
                    <textarea 
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:border-amber-500 focus:outline-none transition-colors"
                      placeholder="Please provide a brief description of your legal matter..."
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-600 to-blue-600 hover:from-amber-700 hover:to-blue-700 text-white py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
                  >
                    Schedule Free Consultation
                  </button>
                </form>
              </div>
              
              {/* Contact Information */}
              <div className="space-y-8">
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-white mb-6">Office Information</h3>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 text-amber-400 mr-4 flex-shrink-0" />
                      <div>
                        <div className="text-white font-medium">Main Office</div>
                        <div className="text-slate-300">123 Justice Boulevard<br />Legal District, LD 12345</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Phone className="w-5 h-5 text-amber-400 mr-4 flex-shrink-0" />
                      <div>
                        <div className="text-white font-medium">Phone</div>
                        <div className="text-slate-300">(555) LAW-HELP<br />(555) 529-1357</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Mail className="w-5 h-5 text-amber-400 mr-4 flex-shrink-0" />
                      <div>
                        <div className="text-white font-medium">Email</div>
                        <div className="text-slate-300">info@lawfirm.com<br />emergency@lawfirm.com</div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 text-amber-400 mr-4 flex-shrink-0" />
                      <div>
                        <div className="text-white font-medium">Hours</div>
                        <div className="text-slate-300">Mon-Fri: 8am-8pm<br />24/7 Emergency Line</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
                  <h3 className="text-xl font-bold text-white mb-4">What to Expect</h3>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-300">Free 30-minute initial consultation</span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-300">Honest assessment of your case</span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-300">Clear explanation of legal options</span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-300">Transparent fee structure</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 py-12 bg-slate-800/30">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <Scale className="w-8 h-8 text-amber-400 mr-3" />
                <h3 className="text-2xl font-bold text-white">Justice & Associates</h3>
              </div>
              <p className="text-slate-400 leading-relaxed mb-4">
                Dedicated to providing exceptional legal representation with integrity, 
                professionalism, and unwavering commitment to our clients' success.
              </p>
              <div className="text-slate-500 text-sm">
                <p>Attorney Advertising. Prior results do not guarantee future outcomes.</p>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Practice Areas</h4>
              <ul className="space-y-2 text-slate-400">
                <li>Corporate Law</li>
                <li>Family Law</li>
                <li>Criminal Defense</li>
                <li>Personal Injury</li>
                <li>Real Estate</li>
                <li>Immigration</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
              <div className="space-y-2 text-slate-400">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>(555) 529-1357</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>info@lawfirm.com</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>123 Justice Blvd, LD 12345</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-700/50 mt-12 pt-8 text-center text-slate-400">
            <p>&copy; 2025 Justice & Associates. All rights reserved. | Attorney Advertising</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LegalServicesPage;