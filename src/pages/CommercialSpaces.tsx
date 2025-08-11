import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, MapPin, Square, Car, Wifi, Calendar, TrendingUp, Building, Eye, Heart, Phone, Mail, Users, DollarSign } from 'lucide-react';

interface CommercialProperty {
  id: number;
  title: string;
  price: number;
  priceType: 'monthly' | 'annually' | 'sale';
  location: string;
  area: number;
  parking: number;
  image: string;
  type: string;
  status: 'available' | 'leased' | 'sold';
  featured: boolean;
  amenities: string[];
  floorPlan?: string;
  availability: string;
  totalFloors?: number;
  yearBuilt: number;
  description: string;
}

const CommercialSpacesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [areaRange, setAreaRange] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Sample commercial property data
  const properties: CommercialProperty[] = [
    {
      id: 1,
      title: "Prime Downtown Office Building",
      price: 25000,
      priceType: "monthly",
      location: "Financial District, NYC",
      area: 15000,
      parking: 50,
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
      type: "office",
      status: "available",
      featured: true,
      amenities: ["High-Speed Internet", "Conference Rooms", "24/7 Security", "Elevator", "HVAC", "Parking"],
      availability: "Immediate",
      totalFloors: 12,
      yearBuilt: 2018,
      description: "Modern office space with panoramic city views and state-of-the-art facilities."
    },
    {
      id: 2,
      title: "Luxury Retail Space",
      price: 8500,
      priceType: "monthly",
      location: "Fifth Avenue, NYC",
      area: 3200,
      parking: 15,
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
      type: "retail",
      status: "available",
      featured: false,
      amenities: ["Street Frontage", "Display Windows", "Security System", "Climate Control"],
      availability: "Q2 2025",
      yearBuilt: 2020,
      description: "High-traffic retail location with excellent visibility and foot traffic."
    },
    {
      id: 3,
      title: "Industrial Warehouse Complex",
      price: 1200000,
      priceType: "sale",
      location: "Brooklyn Industrial Park, NY",
      area: 45000,
      parking: 100,
      image: "https://images.unsplash.com/photo-1566140967404-b8b3932483f5?w=600&h=400&fit=crop",
      type: "warehouse",
      status: "available",
      featured: true,
      amenities: ["Loading Docks", "High Ceilings", "Crane Access", "Security", "Office Space"],
      availability: "30 days",
      yearBuilt: 2015,
      description: "Spacious warehouse with modern logistics capabilities and office facilities."
    },
    {
      id: 4,
      title: "Medical Office Suite",
      price: 12000,
      priceType: "monthly",
      location: "Medical Center District, Houston",
      area: 4500,
      parking: 25,
      image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&h=400&fit=crop",
      type: "medical",
      status: "leased",
      featured: false,
      amenities: ["Medical Grade HVAC", "Multiple Exam Rooms", "Waiting Area", "Parking", "ADA Compliant"],
      availability: "Leased until 2026",
      yearBuilt: 2019,
      description: "Professional medical suite designed for healthcare practitioners."
    },
    {
      id: 5,
      title: "Restaurant Space with Full Kitchen",
      price: 18000,
      priceType: "monthly",
      location: "SoHo, NYC",
      area: 2800,
      parking: 0,
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop",
      type: "restaurant",
      status: "available",
      featured: false,
      amenities: ["Commercial Kitchen", "Bar Area", "Outdoor Seating", "Liquor License", "Storage"],
      availability: "March 2025",
      yearBuilt: 2017,
      description: "Turn-key restaurant space in prime dining location with established infrastructure."
    },
    {
      id: 6,
      title: "Tech Startup Campus",
      price: 35000,
      priceType: "monthly",
      location: "Silicon Valley, CA",
      area: 25000,
      parking: 80,
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
      type: "coworking",
      status: "available",
      featured: true,
      amenities: ["Fiber Internet", "Open Floor Plan", "Meeting Rooms", "Kitchen", "Gym", "Rooftop Terrace"],
      availability: "Immediate",
      totalFloors: 4,
      yearBuilt: 2021,
      description: "Modern tech-focused workspace designed for innovation and collaboration."
    }
  ];

  const filteredProperties = useMemo(() => {
    return properties.filter(property => {
      const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           property.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           property.type.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = selectedType === 'all' || property.type === selectedType;
      const matchesStatus = selectedStatus === 'all' || property.status === selectedStatus;
      
      let matchesArea = true;
      if (areaRange !== 'all') {
        const area = property.area;
        switch (areaRange) {
          case 'under-5k':
            matchesArea = area < 5000;
            break;
          case '5k-15k':
            matchesArea = area >= 5000 && area <= 15000;
            break;
          case '15k-30k':
            matchesArea = area >= 15000 && area <= 30000;
            break;
          case 'over-30k':
            matchesArea = area > 30000;
            break;
        }
      }

      let matchesPrice = true;
      if (priceRange !== 'all') {
        const price = property.price;
        if (property.priceType === 'sale') {
          switch (priceRange) {
            case 'under-500k':
              matchesPrice = price < 500000;
              break;
            case '500k-1m':
              matchesPrice = price >= 500000 && price <= 1000000;
              break;
            case 'over-1m':
              matchesPrice = price > 1000000;
              break;
          }
        } else {
          switch (priceRange) {
            case 'under-10k':
              matchesPrice = price < 10000;
              break;
            case '10k-25k':
              matchesPrice = price >= 10000 && price <= 25000;
              break;
            case 'over-25k':
              matchesPrice = price > 25000;
              break;
          }
        }
      }
      
      return matchesSearch && matchesType && matchesStatus && matchesArea && matchesPrice;
    });
  }, [searchTerm, selectedType, selectedStatus, areaRange, priceRange, properties]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  const formatPrice = (price: number, priceType: string) => {
    if (priceType === 'sale') {
      return `$${price.toLocaleString()}`;
    }
    return `$${price.toLocaleString()}/${priceType === 'monthly' ? 'month' : 'year'}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-500 text-white';
      case 'leased':
        return 'bg-blue-500 text-white';
      case 'sold':
        return 'bg-gray-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getPropertyIcon = (type: string) => {
    switch (type) {
      case 'office':
        return <Building className="w-5 h-5" />;
      case 'retail':
        return <TrendingUp className="w-5 h-5" />;
      case 'warehouse':
        return <Square className="w-5 h-5" />;
      case 'restaurant':
        return <Users className="w-5 h-5" />;
      case 'medical':
        return <Building className="w-5 h-5" />;
      case 'coworking':
        return <Wifi className="w-5 h-5" />;
      default:
        return <Building className="w-5 h-5" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const filterVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: 'auto' }
  };

  return (
    <div className="min-h-screen mt-20 bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white shadow-sm border-b"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex justify-center mb-4"
            >
              <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl">
                <Building className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            >
              Commercial Spaces
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto"
            >
              Find the perfect commercial property for your business. From modern offices to retail spaces and industrial facilities.
            </motion.p>
          </div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">150+</div>
              <div className="text-gray-600">Available Spaces</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">98%</div>
              <div className="text-gray-600">Occupancy Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">25+</div>
              <div className="text-gray-600">Property Types</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">500+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
          </motion.div>

          {/* Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="relative max-w-2xl mx-auto mb-6"
          >
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by location, property type, or business use..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 text-lg border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
            />
          </motion.div>

          {/* Control Bar */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-between items-center gap-4"
          >
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-md"
            >
              <Filter className="w-5 h-5" />
              Advanced Filters
            </button>

            <div className="flex items-center gap-4">
              <span className="text-gray-600">{filteredProperties.length} properties found</span>
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-2 rounded-md transition-colors ${
                    viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                  }`}
                >
                  Grid
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-3 py-2 rounded-md transition-colors ${
                    viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                  }`}
                >
                  List
                </button>
              </div>
            </div>
          </motion.div>

          {/* Advanced Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                variants={filterVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="mt-6 bg-gray-50 rounded-2xl p-6 shadow-inner"
              >
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Types</option>
                      <option value="office">Office</option>
                      <option value="retail">Retail</option>
                      <option value="warehouse">Warehouse</option>
                      <option value="restaurant">Restaurant</option>
                      <option value="medical">Medical</option>
                      <option value="coworking">Co-working</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Status</option>
                      <option value="available">Available</option>
                      <option value="leased">Leased</option>
                      <option value="sold">Sold</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Area (sq ft)</label>
                    <select
                      value={areaRange}
                      onChange={(e) => setAreaRange(e.target.value)}
                      className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Sizes</option>
                      <option value="under-5k">Under 5,000</option>
                      <option value="5k-15k">5,000 - 15,000</option>
                      <option value="15k-30k">15,000 - 30,000</option>
                      <option value="over-30k">Over 30,000</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                    <select
                      value={priceRange}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Prices</option>
                      <option value="under-10k">Under $10K/month</option>
                      <option value="10k-25k">$10K - $25K/month</option>
                      <option value="over-25k">Over $25K/month</option>
                      <option value="under-500k">Under $500K (Sale)</option>
                      <option value="500k-1m">$500K - $1M (Sale)</option>
                      <option value="over-1m">Over $1M (Sale)</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <button
                      onClick={() => {
                        setSearchTerm('');
                        setSelectedType('all');
                        setSelectedStatus('all');
                        setAreaRange('all');
                        setPriceRange('all');
                      }}
                      className="w-full p-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors"
                    >
                      Clear All
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Properties Grid/List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className={viewMode === 'grid' 
            ? "grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8" 
            : "space-y-6"
          }
        >
          <AnimatePresence mode="wait">
            {filteredProperties.map((property) => (
              <motion.div
                key={property.id}
                variants={cardVariants}
                layout
                className={`bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group ${
                  viewMode === 'list' ? 'flex' : ''
                }`}
              >
                <div className={`relative ${viewMode === 'list' ? 'w-80 flex-shrink-0' : ''}`}>
                  <motion.img
                    src={property.image}
                    alt={property.title}
                    className={`object-cover group-hover:scale-105 transition-transform duration-300 ${
                      viewMode === 'list' ? 'w-full h-64' : 'w-full h-64'
                    }`}
                    whileHover={{ scale: 1.02 }}
                  />
                  
                  {/* Status Badge */}
                  <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(property.status)}`}>
                    {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
                  </div>

                  {/* Featured Badge */}
                  {property.featured && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </div>
                  )}

                  {/* Property Type Icon */}
                  <div className="absolute bottom-4 left-4 p-2 bg-white/90 backdrop-blur-sm rounded-lg">
                    {getPropertyIcon(property.type)}
                  </div>

                  {/* Action Buttons */}
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleFavorite(property.id)}
                      className={`p-2 rounded-full shadow-lg backdrop-blur-sm ${
                        favorites.includes(property.id) 
                          ? 'bg-red-500 text-white' 
                          : 'bg-white/90 text-gray-600 hover:text-red-500'
                      }`}
                    >
                      <Heart className="w-4 h-4" fill={favorites.includes(property.id) ? 'currentColor' : 'none'} />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 bg-white/90 text-gray-600 hover:text-blue-500 rounded-full shadow-lg backdrop-blur-sm"
                    >
                      <Eye className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>

                <div className="p-6 flex-1">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{property.title}</h3>
                      <div className="flex items-center text-gray-500 text-sm">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span>{property.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold text-blue-600">
                        {formatPrice(property.price, property.priceType)}
                      </span>
                      <div className="text-sm text-gray-500">
                        {property.priceType === 'sale' ? 'Purchase' : 'Lease'}
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{property.description}</p>

                  <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                    <div className="flex items-center text-gray-600">
                      <Square className="w-4 h-4 mr-1" />
                      <span>{property.area.toLocaleString()} sq ft</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Car className="w-4 h-4 mr-1" />
                      <span>{property.parking} parking</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>{property.availability}</span>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {property.amenities.slice(0, viewMode === 'list' ? 6 : 4).map((amenity, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-lg"
                        >
                          {amenity}
                        </span>
                      ))}
                      {property.amenities.length > (viewMode === 'list' ? 6 : 4) && (
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-lg">
                          +{property.amenities.length - (viewMode === 'list' ? 6 : 4)} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition-colors font-medium"
                    >
                      View Details
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="p-3 border border-gray-300 rounded-xl hover:border-gray-400 transition-colors"
                    >
                      <Phone className="w-5 h-5 text-gray-600" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="p-3 border border-gray-300 rounded-xl hover:border-gray-400 transition-colors"
                    >
                      <Mail className="w-5 h-5 text-gray-600" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProperties.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">🏢</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No commercial spaces found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or filters</p>
          </motion.div>
        )}
      </div>

      {/* CTA Section */}
      {filteredProperties.length > 0 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 py-16"
        >
          <div className="max-w-4xl mx-auto text-center px-4">
            <h2 className="text-3xl font-bold text-white mb-4">
              Need Help Finding the Perfect Space?
            </h2>
            <p className="text-blue-100 mb-8 text-lg">
              Our commercial real estate experts are here to help you find the ideal property for your business needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-blue-600 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Schedule Consultation
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border-2 border-white text-white rounded-2xl font-semibold hover:bg-white hover:text-blue-600 transition-all"
              >
                Load More Properties
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Quick Stats Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white py-12 border-t"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Building className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">2M+</div>
              <div className="text-gray-600">Total Sq Ft Available</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">15+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">1000+</div>
              <div className="text-gray-600">Businesses Served</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <DollarSign className="w-8 h-8 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-gray-900">$5B+</div>
              <div className="text-gray-600">Transactions Closed</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CommercialSpacesPage;