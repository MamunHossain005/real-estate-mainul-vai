import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  MapPin,
  Square,
  TrendingUp,
  FileText,
  Zap,
  Droplets,
  Car,
  Trees,
  Building2,
  Eye,
  Heart,
  Phone,
  Mail,
  Calculator,
  Map,
  Calendar,
  AlertCircle,
  CheckCircle,
  Target,
} from "lucide-react";

interface LandProperty {
  id: number;
  title: string;
  price: number;
  pricePerAcre: number;
  location: string;
  totalAcres: number;
  zoning: string;
  developmentType: string;
  status: "available" | "under-contract" | "sold" | "development-ready";
  featured: boolean;
  image: string;
  utilities: {
    water: boolean;
    sewer: boolean;
    electric: boolean;
    gas: boolean;
    internet: boolean;
  };
  accessibility: {
    roadAccess: boolean;
    highway: string;
    publicTransport: boolean;
  };
  permits: {
    environmental: boolean;
    building: boolean;
    subdivision: boolean;
  };
  potentialUse: string[];
  roi: number;
  timeframe: string;
  description: string;
  nearbyAmenities: string[];
  developmentPotential: "high" | "medium" | "low";
}

const LandDevelopmentSalesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedZoning, setSelectedZoning] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [acreageRange, setAcreageRange] = useState("all");
  const [priceRange, setPriceRange] = useState("all");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "all" | "development" | "investment"
  >("all");

  // Sample land property data
  const properties: LandProperty[] = [
    {
      id: 1,
      title: "Prime Commercial Development Land",
      price: 2500000,
      pricePerAcre: 125000,
      location: "Interstate 45 Corridor, Houston, TX",
      totalAcres: 20,
      zoning: "commercial",
      developmentType: "mixed-use",
      status: "available",
      featured: true,
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop",
      utilities: {
        water: true,
        sewer: true,
        electric: true,
        gas: true,
        internet: true,
      },
      accessibility: {
        roadAccess: true,
        highway: "I-45 (0.5 miles)",
        publicTransport: true,
      },
      permits: {
        environmental: true,
        building: false,
        subdivision: true,
      },
      potentialUse: [
        "Shopping Center",
        "Office Complex",
        "Mixed-Use Development",
        "Hotel",
      ],
      roi: 35,
      timeframe: "18-24 months",
      description:
        "Exceptional commercial development opportunity with highway visibility and all utilities available.",
      nearbyAmenities: [
        "Major Shopping Mall",
        "Airport",
        "Business District",
        "Medical Center",
      ],
      developmentPotential: "high",
    },
    {
      id: 2,
      title: "Residential Subdivision Ready",
      price: 1800000,
      pricePerAcre: 45000,
      location: "Cedar Creek, Austin, TX",
      totalAcres: 40,
      zoning: "residential",
      developmentType: "residential",
      status: "development-ready",
      featured: true,
      image:
        "https://images.unsplash.com/photo-1440066183140-26074bf8d5a9?w=600&h=400&fit=crop",
      utilities: {
        water: true,
        sewer: false,
        electric: true,
        gas: false,
        internet: true,
      },
      accessibility: {
        roadAccess: true,
        highway: "US-290 (2 miles)",
        publicTransport: false,
      },
      permits: {
        environmental: true,
        building: true,
        subdivision: true,
      },
      potentialUse: ["Single Family Homes", "Townhouses", "Luxury Estates"],
      roi: 28,
      timeframe: "12-18 months",
      description:
        "Approved for 120-unit residential subdivision with infrastructure planning completed.",
      nearbyAmenities: [
        "Golf Course",
        "Shopping Centers",
        "Top-Rated Schools",
        "Parks",
      ],
      developmentPotential: "high",
    },
    {
      id: 3,
      title: "Industrial Development Tract",
      price: 3200000,
      pricePerAcre: 80000,
      location: "Port of Houston Area, TX",
      totalAcres: 40,
      zoning: "industrial",
      developmentType: "industrial",
      status: "available",
      featured: false,
      image:
        "https://images.unsplash.com/photo-1586182987320-4f376d39d787?w=600&h=400&fit=crop",
      utilities: {
        water: true,
        sewer: true,
        electric: true,
        gas: true,
        internet: false,
      },
      accessibility: {
        roadAccess: true,
        highway: "I-10 (1 mile)",
        publicTransport: false,
      },
      permits: {
        environmental: true,
        building: false,
        subdivision: false,
      },
      potentialUse: [
        "Manufacturing",
        "Warehouse",
        "Distribution Center",
        "Logistics Hub",
      ],
      roi: 22,
      timeframe: "24-36 months",
      description:
        "Strategic industrial location near major port and transportation networks.",
      nearbyAmenities: [
        "Port Facilities",
        "Rail Access",
        "Industrial Parks",
        "Logistics Centers",
      ],
      developmentPotential: "medium",
    },
    {
      id: 4,
      title: "Agricultural Investment Land",
      price: 950000,
      pricePerAcre: 9500,
      location: "Brazos Valley, TX",
      totalAcres: 100,
      zoning: "agricultural",
      developmentType: "agricultural",
      status: "available",
      featured: false,
      image:
        "https://images.unsplash.com/photo-1574486782170-074fb9f3b55b?w=600&h=400&fit=crop",
      utilities: {
        water: true,
        sewer: false,
        electric: true,
        gas: false,
        internet: false,
      },
      accessibility: {
        roadAccess: true,
        highway: "State Highway 6 (3 miles)",
        publicTransport: false,
      },
      permits: {
        environmental: true,
        building: false,
        subdivision: false,
      },
      potentialUse: [
        "Crop Production",
        "Cattle Ranch",
        "Solar Farm",
        "Future Development",
      ],
      roi: 15,
      timeframe: "5-10 years",
      description:
        "Prime agricultural land with development potential as city expands outward.",
      nearbyAmenities: [
        "Farm-to-Market Roads",
        "Irrigation Systems",
        "Agricultural Services",
      ],
      developmentPotential: "medium",
    },
    {
      id: 5,
      title: "Waterfront Development Opportunity",
      price: 4500000,
      pricePerAcre: 300000,
      location: "Lake Travis, Austin, TX",
      totalAcres: 15,
      zoning: "mixed-use",
      developmentType: "luxury-residential",
      status: "under-contract",
      featured: true,
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
      utilities: {
        water: true,
        sewer: true,
        electric: true,
        gas: true,
        internet: true,
      },
      accessibility: {
        roadAccess: true,
        highway: "Highway 620 (0.2 miles)",
        publicTransport: false,
      },
      permits: {
        environmental: false,
        building: false,
        subdivision: false,
      },
      potentialUse: [
        "Luxury Condos",
        "Marina Development",
        "Resort",
        "Private Estates",
      ],
      roi: 45,
      timeframe: "30-42 months",
      description:
        "Exclusive waterfront property with 800 feet of lake frontage and marina potential.",
      nearbyAmenities: [
        "Marina",
        "Golf Course",
        "Restaurants",
        "Recreation Areas",
      ],
      developmentPotential: "high",
    },
    {
      id: 6,
      title: "Tech Campus Development Site",
      price: 5800000,
      pricePerAcre: 193333,
      location: "Austin Tech Corridor, TX",
      totalAcres: 30,
      zoning: "commercial",
      developmentType: "office-tech",
      status: "available",
      featured: true,
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop",
      utilities: {
        water: true,
        sewer: true,
        electric: true,
        gas: true,
        internet: true,
      },
      accessibility: {
        roadAccess: true,
        highway: "MoPac Expressway (0.8 miles)",
        publicTransport: true,
      },
      permits: {
        environmental: true,
        building: false,
        subdivision: true,
      },
      potentialUse: [
        "Tech Campus",
        "Corporate Headquarters",
        "Innovation Hub",
        "Mixed-Use",
      ],
      roi: 40,
      timeframe: "24-30 months",
      description:
        "Premier location for technology companies with fiber infrastructure and transit access.",
      nearbyAmenities: [
        "Tech Companies",
        "University",
        "Airport",
        "Entertainment District",
      ],
      developmentPotential: "high",
    },
  ];

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch =
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.zoning.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesZoning =
        selectedZoning === "all" || property.zoning === selectedZoning;
      const matchesType =
        selectedType === "all" || property.developmentType === selectedType;
      const matchesStatus =
        selectedStatus === "all" || property.status === selectedStatus;

      let matchesAcreage = true;
      if (acreageRange !== "all") {
        const acres = property.totalAcres;
        switch (acreageRange) {
          case "under-10":
            matchesAcreage = acres < 10;
            break;
          case "10-50":
            matchesAcreage = acres >= 10 && acres <= 50;
            break;
          case "50-100":
            matchesAcreage = acres >= 50 && acres <= 100;
            break;
          case "over-100":
            matchesAcreage = acres > 100;
            break;
        }
      }

      let matchesPrice = true;
      if (priceRange !== "all") {
        const price = property.price;
        switch (priceRange) {
          case "under-1m":
            matchesPrice = price < 1000000;
            break;
          case "1m-3m":
            matchesPrice = price >= 1000000 && price <= 3000000;
            break;
          case "3m-5m":
            matchesPrice = price >= 3000000 && price <= 5000000;
            break;
          case "over-5m":
            matchesPrice = price > 5000000;
            break;
        }
      }

      // Tab filtering
      let matchesTab = true;
      if (activeTab === "development") {
        matchesTab = property.developmentPotential === "high";
      } else if (activeTab === "investment") {
        matchesTab = property.roi >= 25;
      }

      return (
        matchesSearch &&
        matchesZoning &&
        matchesType &&
        matchesStatus &&
        matchesAcreage &&
        matchesPrice &&
        matchesTab
      );
    });
  }, [
    searchTerm,
    selectedZoning,
    selectedType,
    selectedStatus,
    acreageRange,
    priceRange,
    activeTab,
    properties,
  ]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-500 text-white";
      case "under-contract":
        return "bg-yellow-500 text-white";
      case "sold":
        return "bg-gray-500 text-white";
      case "development-ready":
        return "bg-blue-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getPotentialColor = (potential: string) => {
    switch (potential) {
      case "high":
        return "text-green-600 bg-green-50";
      case "medium":
        return "text-yellow-600 bg-yellow-50";
      case "low":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const filterVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: "auto" },
  };

  return (
    <div className="min-h-screen mt-20 bg-gradient-to-br from-green-50 to-blue-50">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-green-600 to-blue-600 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex justify-center mb-6"
            >
              <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl">
                <Trees className="w-12 h-12 text-white" />
              </div>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              Land Development & Sales
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl md:text-2xl text-green-100 max-w-4xl mx-auto mb-8"
            >
              Unlock the potential of raw land. From prime development sites to
              investment opportunities, find your next big project with expert
              guidance and comprehensive market insights.
            </motion.p>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
            >
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
                <div className="text-3xl font-bold">1000+</div>
                <div className="text-green-100">Acres Available</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
                <div className="text-3xl font-bold">$50M+</div>
                <div className="text-green-100">Land Sales</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
                <div className="text-3xl font-bold">200+</div>
                <div className="text-green-100">Projects Completed</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
                <div className="text-3xl font-bold">25%</div>
                <div className="text-green-100">Avg ROI</div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Navigation Tabs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white shadow-sm border-b sticky top-0 z-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="flex bg-gray-100 rounded-xl p-1 my-4">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === "all"
                    ? "bg-white shadow-sm text-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                All Properties
              </button>
              <button
                onClick={() => setActiveTab("development")}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === "development"
                    ? "bg-white shadow-sm text-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                High Development
              </button>
              <button
                onClick={() => setActiveTab("investment")}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === "investment"
                    ? "bg-white shadow-sm text-gray-900"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Investment Grade
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Search and Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative max-w-2xl mx-auto mb-6"
        >
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by location, zoning, or development type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-4 text-lg border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent shadow-sm bg-white"
          />
        </motion.div>

        {/* Filter Controls */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6"
        >
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors shadow-md"
          >
            <Filter className="w-5 h-5" />
            Advanced Filters
          </button>

          <div className="flex items-center gap-4">
            <span className="text-gray-600">
              {filteredProperties.length} properties found
            </span>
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
              className="mb-8 bg-white rounded-2xl p-6 shadow-sm border"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Zoning
                  </label>
                  <select
                    value={selectedZoning}
                    onChange={(e) => setSelectedZoning(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="all">All Zoning</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="industrial">Industrial</option>
                    <option value="mixed-use">Mixed-Use</option>
                    <option value="agricultural">Agricultural</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Development Type
                  </label>
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="all">All Types</option>
                    <option value="residential">Residential</option>
                    <option value="mixed-use">Mixed-Use</option>
                    <option value="industrial">Industrial</option>
                    <option value="agricultural">Agricultural</option>
                    <option value="luxury-residential">
                      Luxury Residential
                    </option>
                    <option value="office-tech">Office/Tech</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status
                  </label>
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="all">All Status</option>
                    <option value="available">Available</option>
                    <option value="development-ready">Development Ready</option>
                    <option value="under-contract">Under Contract</option>
                    <option value="sold">Sold</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Acreage
                  </label>
                  <select
                    value={acreageRange}
                    onChange={(e) => setAcreageRange(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="all">All Sizes</option>
                    <option value="under-10">Under 10 acres</option>
                    <option value="10-50">10-50 acres</option>
                    <option value="50-100">50-100 acres</option>
                    <option value="over-100">Over 100 acres</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range
                  </label>
                  <select
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value="all">All Prices</option>
                    <option value="under-1m">Under $1M</option>
                    <option value="1m-3m">$1M - $3M</option>
                    <option value="3m-5m">$3M - $5M</option>
                    <option value="over-5m">Over $5M</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedZoning("all");
                      setSelectedType("all");
                      setSelectedStatus("all");
                      setAcreageRange("all");
                      setPriceRange("all");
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

      {/* Properties Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="wait">
            {filteredProperties.map((property) => (
              <motion.div
                key={property.id}
                variants={cardVariants}
                layout
                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                <div className="relative">
                  <motion.img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    whileHover={{ scale: 1.02 }}
                  />

                  {/* Status Badge */}
                  <div
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                      property.status
                    )}`}
                  >
                    {property.status
                      .replace("-", " ")
                      .replace(/\b\w/g, (l) => l.toUpperCase())}
                  </div>

                  {/* Featured Badge */}
                  {property.featured && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </div>
                  )}

                  {/* Development Potential Badge */}
                  <div
                    className={`absolute bottom-4 left-4 px-3 py-1 rounded-full text-sm font-medium ${getPotentialColor(
                      property.developmentPotential
                    )}`}
                  >
                    {property.developmentPotential.charAt(0).toUpperCase() +
                      property.developmentPotential.slice(1)}{" "}
                    Potential
                  </div>

                  {/* Action Buttons */}
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleFavorite(property.id)}
                      className={`p-2 rounded-full shadow-lg backdrop-blur-sm ${
                        favorites.includes(property.id)
                          ? "bg-red-500 text-white"
                          : "bg-white/90 text-gray-600 hover:text-red-500"
                      }`}
                    >
                      <Heart
                        className="w-4 h-4"
                        fill={
                          favorites.includes(property.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 bg-white/90 text-gray-600 hover:text-green-500 rounded-full shadow-lg backdrop-blur-sm"
                    >
                      <Eye className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>

                <div className="p-8">
                  {/* Header */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {property.title}
                      </h3>
                      <div className="flex items-center text-gray-500 mb-2">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span className="text-sm">{property.location}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="bg-gray-100 px-2 py-1 rounded-lg">
                          {property.zoning}
                        </span>
                        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-lg">
                          {property.developmentType}
                        </span>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-3xl font-bold text-green-600">
                        ${property.price.toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-500">
                        ${property.pricePerAcre.toLocaleString()}/acre
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 line-clamp-2">
                    {property.description}
                  </p>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600">
                          Total Acreage
                        </span>
                        <Square className="w-4 h-4 text-gray-400" />
                      </div>
                      <div className="text-xl font-bold text-gray-900">
                        {property.totalAcres} acres
                      </div>
                    </div>
                    <div className="bg-green-50 rounded-xl p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-green-600">
                          Projected ROI
                        </span>
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      </div>
                      <div className="text-xl font-bold text-green-700">
                        {property.roi}%
                      </div>
                    </div>
                  </div>

                  {/* Development Timeline */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">
                        Development Timeline
                      </span>
                      <Calendar className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="bg-blue-50 rounded-xl p-3">
                      <div className="text-blue-700 font-medium">
                        {property.timeframe}
                      </div>
                    </div>
                  </div>

                  {/* Utilities Status */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-gray-700 mb-3">
                      Available Utilities
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      <div
                        className={`flex items-center gap-2 text-sm ${
                          property.utilities.water
                            ? "text-green-600"
                            : "text-gray-400"
                        }`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full ${
                            property.utilities.water
                              ? "bg-green-500"
                              : "bg-gray-300"
                          }`}
                        ></div>
                        <Droplets className="w-4 h-4" />
                        Water
                      </div>
                      <div
                        className={`flex items-center gap-2 text-sm ${
                          property.utilities.sewer
                            ? "text-green-600"
                            : "text-gray-400"
                        }`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full ${
                            property.utilities.sewer
                              ? "bg-green-500"
                              : "bg-gray-300"
                          }`}
                        ></div>
                        <Building2 className="w-4 h-4" />
                        Sewer
                      </div>
                      <div
                        className={`flex items-center gap-2 text-sm ${
                          property.utilities.electric
                            ? "text-green-600"
                            : "text-gray-400"
                        }`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full ${
                            property.utilities.electric
                              ? "bg-green-500"
                              : "bg-gray-300"
                          }`}
                        ></div>
                        <Zap className="w-4 h-4" />
                        Electric
                      </div>
                      <div
                        className={`flex items-center gap-2 text-sm ${
                          property.utilities.gas
                            ? "text-green-600"
                            : "text-gray-400"
                        }`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full ${
                            property.utilities.gas
                              ? "bg-green-500"
                              : "bg-gray-300"
                          }`}
                        ></div>
                        <Target className="w-4 h-4" />
                        Gas
                      </div>
                    </div>
                  </div>

                  {/* Permits & Approvals */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-gray-700 mb-3">
                      Permits & Approvals
                    </h4>
                    <div className="space-y-2">
                      <div
                        className={`flex items-center gap-2 text-sm ${
                          property.permits.environmental
                            ? "text-green-600"
                            : "text-gray-400"
                        }`}
                      >
                        {property.permits.environmental ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <AlertCircle className="w-4 h-4" />
                        )}
                        Environmental Clearance
                      </div>
                      <div
                        className={`flex items-center gap-2 text-sm ${
                          property.permits.building
                            ? "text-green-600"
                            : "text-gray-400"
                        }`}
                      >
                        {property.permits.building ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <AlertCircle className="w-4 h-4" />
                        )}
                        Building Permits
                      </div>
                      <div
                        className={`flex items-center gap-2 text-sm ${
                          property.permits.subdivision
                            ? "text-green-600"
                            : "text-gray-400"
                        }`}
                      >
                        {property.permits.subdivision ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          <AlertCircle className="w-4 h-4" />
                        )}
                        Subdivision Approval
                      </div>
                    </div>
                  </div>

                  {/* Potential Uses */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-gray-700 mb-3">
                      Development Potential
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {property.potentialUse.map((use, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gradient-to-r from-green-100 to-blue-100 text-green-800 text-xs rounded-full font-medium"
                        >
                          {use}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highway Access */}
                  <div className="mb-6 bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">
                        Highway Access
                      </span>
                      <Car className="w-4 h-4 text-gray-400" />
                    </div>
                    <div className="text-sm text-gray-600">
                      {property.accessibility.highway}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition-colors font-medium"
                    >
                      <Eye className="w-4 h-4" />
                      View Details
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center justify-center gap-2 border-2 border-green-600 text-green-600 py-3 rounded-xl hover:bg-green-600 hover:text-white transition-colors font-medium"
                    >
                      <Calculator className="w-4 h-4" />
                      ROI Calculator
                    </motion.button>
                  </div>

                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      Call
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      Email
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 transition-colors"
                    >
                      <Map className="w-4 h-4" />
                      Map View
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
            <div className="text-6xl mb-4">🌱</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              No land properties found
            </h3>
            <p className="text-gray-600">
              Try adjusting your search criteria or filters
            </p>
          </motion.div>
        )}
      </div>

      {/* Services Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Comprehensive Development Services
            </h2>
            <p className="text-xl text-gray-600">
              From site selection to project completion, we guide you through
              every step
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ y: -5 }}
              className="text-center p-8 rounded-2xl bg-gradient-to-br from-green-50 to-blue-50 border border-green-100"
            >
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Site Analysis
              </h3>
              <p className="text-gray-600">
                Comprehensive feasibility studies, soil analysis, environmental
                assessments, and zoning research
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="text-center p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100"
            >
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Permit & Legal
              </h3>
              <p className="text-gray-600">
                Navigate complex permitting processes, zoning applications, and
                legal documentation
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="text-center p-8 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100"
            >
              <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Investment Analysis
              </h3>
              <p className="text-gray-600">
                Market analysis, ROI projections, financing options, and
                investment strategy development
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-r from-green-600 to-blue-600 py-16"
      >
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Next Development Project?
          </h2>
          <p className="text-green-100 mb-8 text-lg">
            Connect with our land development experts and turn your vision into
            reality
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-green-600 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              Schedule Consultation
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border-2 border-white text-white rounded-2xl font-semibold hover:bg-white hover:text-green-600 transition-all"
            >
              Download Investment Guide
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Market Insights Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gray-50 py-12"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Market Insights
            </h3>
            <p className="text-gray-600">
              Stay informed with the latest land development trends
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-green-600 mb-2">+12%</div>
              <div className="text-gray-600 text-sm">Land Value Growth</div>
              <div className="text-xs text-gray-500 mt-1">YoY Average</div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-blue-600 mb-2">
                18 months
              </div>
              <div className="text-gray-600 text-sm">Avg Development Time</div>
              <div className="text-xs text-gray-500 mt-1">
                Residential Projects
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-purple-600 mb-2">65%</div>
              <div className="text-gray-600 text-sm">Success Rate</div>
              <div className="text-xs text-gray-500 mt-1">
                Approved Projects
              </div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-2xl font-bold text-orange-600 mb-2">
                $2.1M
              </div>
              <div className="text-gray-600 text-sm">Avg Project Value</div>
              <div className="text-xs text-gray-500 mt-1">
                Commercial Development
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LandDevelopmentSalesPage;
