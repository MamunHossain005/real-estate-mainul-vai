import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface BackgroundImage {
  url: string;
  alt: string;
  title: string;
  description: string;
}

const HeroSection: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState<boolean>(true);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState<boolean>(false);

  // Array of background images for the carousel
  const backgroundImages: BackgroundImage[] = [
    {
      url: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1",
      alt: "Luxury Modern Villa",
      title: "Luxury Modern Villas",
      description: "Experience unparalleled elegance in our collection of luxury modern villas featuring contemporary architecture, premium finishes, and expansive living spaces in Bangladesh's most exclusive neighborhoods."
    },
    {
      url: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1",
      alt: "Contemporary Apartment Complex",
      title: "Contemporary Apartments",
      description: "Discover sophisticated urban living in our contemporary apartment complexes with modern amenities, smart home features, and stunning city views in prime locations across Bangladesh."
    },
    {
      url: "https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1",
      alt: "Premium Office Building",
      title: "Premium Office Spaces",
      description: "Elevate your business presence with our premium office buildings featuring state-of-the-art facilities, flexible floor plans, and strategic locations in Bangladesh's thriving commercial districts."
    },
    {
      url: "https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1",
      alt: "Waterfront Property",
      title: "Waterfront Properties",
      description: "Embrace serene waterfront living with breathtaking views, private beaches, and exclusive marina access. These exceptional properties offer the perfect blend of luxury and tranquility."
    },
    {
      url: "https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1",
      alt: "Urban Development",
      title: "Urban Development Projects",
      description: "Be part of Bangladesh's urban transformation with our innovative mixed-use developments featuring residential towers, retail spaces, and community amenities in rapidly growing city centers."
    }
  ];

  const handleVideoPlay = (): void => {
    setIsVideoModalOpen(true);
    setIsAutoPlaying(false); // Pause carousel when video opens
  };

  const handleCloseVideo = (): void => {
    setIsVideoModalOpen(false);
    setIsAutoPlaying(true); // Resume carousel when video closes
  };

  const nextImage = (): void => {
    setCurrentImageIndex((prevIndex: number) => 
      prevIndex === backgroundImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = (): void => {
    setCurrentImageIndex((prevIndex: number) => 
      prevIndex === 0 ? backgroundImages.length - 1 : prevIndex - 1
    );
  };

  const goToImage = (index: number): void => {
    setCurrentImageIndex(index);
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying || isVideoModalOpen) return;
    
    const interval = setInterval(() => {
      nextImage();
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [currentImageIndex, isAutoPlaying, isVideoModalOpen]);

  const handleMouseEnter = (): void => setIsAutoPlaying(false);
  const handleMouseLeave = (): void => setIsAutoPlaying(true);

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounceSlow {
          0%, 20%, 53%, 80%, 100% {
            animation-timing-function: cubic-bezier(0.215, 0.610, 0.355, 1.000);
            transform: translate3d(0,0,0);
          }
          40%, 43% {
            animation-timing-function: cubic-bezier(0.755, 0.050, 0.855, 0.060);
            transform: translate3d(0, -8px, 0);
          }
          70% {
            animation-timing-function: cubic-bezier(0.755, 0.050, 0.855, 0.060);
            transform: translate3d(0, -4px, 0);
          }
          90% {
            transform: translate3d(0,-2px,0);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out;
        }

        .animate-slide-up {
          animation: slideUp 0.8s ease-out 0.2s both;
        }

        .animate-slide-up-delay-1 {
          animation: slideUp 0.8s ease-out 0.4s both;
        }

        .animate-slide-up-delay-2 {
          animation: slideUp 0.8s ease-out 0.6s both;
        }

        .animate-bounce-slow {
          animation: bounceSlow 2s infinite 1s;
        }

        /* Mobile-specific text adjustments */
        @media (max-width: 640px) {
          .hero-text-shadow {
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.7);
          }
        }

        /* Ensure proper text scaling on very small devices */
        @media (max-width: 375px) {
          .hero-title-small {
            font-size: 1.75rem !important;
            line-height: 1.2;
          }
          
          .hero-subtitle-small {
            font-size: 1.5rem !important;
            line-height: 1.3;
          }
        }
      `}</style>
      
      <section 
        className="relative h-[700px] lg:h-[900px] md:h-screen flex items-center justify-center overflow-hidden"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Background Image Carousel */}
        <div className="absolute inset-0 z-0">
          {backgroundImages.map((image: BackgroundImage, index: number) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50"></div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevImage}
          className="absolute hidden left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-200 backdrop-blur-sm"
          aria-label="Previous image"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <button
          onClick={nextImage}
          className="absolute hidden right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-200 backdrop-blur-sm"
          aria-label="Next image"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Carousel Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
          {backgroundImages.map((_: BackgroundImage, index: number) => (
            <button
              key={index}
              onClick={() => goToImage(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentImageIndex
                  ? 'bg-amber-500 scale-110'
                  : 'bg-white/50 hover:bg-white/70'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="space-y-4 sm:space-y-6 md:space-y-8 animate-fade-in-up py-8 sm:py-12 md:py-16">
            <motion.h1 
              key={`title-${currentImageIndex}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight"
            >
              <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-2">
                Find Your Dream
              </span>
              <span className="text-amber-500">{backgroundImages[currentImageIndex].title}</span>
            </motion.h1>

            <motion.p 
              key={`description-${currentImageIndex}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-200 max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto leading-relaxed px-2 sm:px-4"
            >
              {backgroundImages[currentImageIndex].description}
            </motion.p>

            <motion.div 
              key={`buttons-${currentImageIndex}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4 sm:px-0"
            >
              <motion.button 
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="group flex items-center justify-center space-x-2 bg-amber-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base lg:text-lg hover:bg-amber-700 transition-colors duration-200 shadow-lg hover:shadow-amber-600/25 w-full sm:w-auto min-w-[200px] sm:min-w-[220px]"
              >
                <span>Explore Properties</span>
                <motion.div
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                </motion.div>
              </motion.button>

              <motion.button
                onClick={handleVideoPlay}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="group flex items-center justify-center space-x-2 bg-transparent border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-sm sm:text-base lg:text-lg hover:bg-white hover:text-gray-900 transition-all duration-200 backdrop-blur-sm hover:backdrop-blur-md w-full sm:w-auto min-w-[200px] sm:min-w-[220px]"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Play className="h-4 w-4 sm:h-5 sm:w-5" />
                </motion.div>
                <span>Watch Video</span>
              </motion.button>
            </motion.div>
          </div>

          {/* Scroll Indicator - Hidden on small mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="absolute  left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white rounded-full flex justify-center"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-0.5 h-2 sm:w-1 sm:h-3 bg-white rounded-full mt-1 sm:mt-2"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Video Modal */}
        {isVideoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-2 sm:p-4"
            onClick={handleCloseVideo}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-6xl h-full max-h-[95vh] bg-black rounded-lg sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header with Close Button */}
              <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-black/80 to-transparent p-3 sm:p-4">
                <div className="flex justify-between items-start">
                  <div className="text-white">
                    <h3 className="text-lg sm:text-xl font-semibold">
                      {backgroundImages[currentImageIndex].title} Showcase
                    </h3>
                    <p className="text-gray-300 text-sm hidden sm:block mt-1">
                      Premium Properties in Bangladesh
                    </p>
                  </div>
                  <button
                    onClick={handleCloseVideo}
                    className="bg-black/50 hover:bg-black/70 text-white p-2 sm:p-3 rounded-full transition-all duration-200 ml-4 flex-shrink-0"
                    aria-label="Close video"
                  >
                    <svg className="h-5 w-5 sm:h-6 sm:w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Video Container */}
              <div className="relative flex-1 bg-black">
                <video
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster="https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=1"
                >
                  <source 
                    src="https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4" 
                    type="video/mp4" 
                  />
                  {/* Fallback for browsers that don't support video */}
                  <div className="flex items-center justify-center h-full bg-gray-900 text-white p-4">
                    <div className="text-center">
                      <Play className="h-12 w-12 sm:h-16 sm:w-16 mx-auto mb-4 text-amber-500" />
                      <p className="text-lg sm:text-xl">Video not supported</p>
                      <p className="text-gray-400 mt-2 text-sm">Please try a different browser</p>
                    </div>
                  </div>
                </video>
              </div>

              {/* Bottom Info Panel - Hidden on mobile in portrait mode */}
              <div className="bg-gray-900 p-3 sm:p-6 block sm:block">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                  <div>
                    <h4 className="text-white text-base sm:text-lg font-semibold mb-2">Property Features</h4>
                    <div className="flex flex-wrap gap-2 sm:gap-4 text-gray-300 text-xs sm:text-sm">
                      <div className="flex items-center space-x-1 sm:space-x-2">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-amber-500 rounded-full"></div>
                        <span>Premium Locations</span>
                      </div>
                      <div className="flex items-center space-x-1 sm:space-x-2">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-amber-500 rounded-full"></div>
                        <span>Modern Amenities</span>
                      </div>
                      <div className="flex items-center space-x-1 sm:space-x-2">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-amber-500 rounded-full"></div>
                        <span>World-Class Design</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Contact Button - Only on larger screens */}
                  <div className="hidden sm:block">
                    <button className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors duration-200">
                      Contact Agent
                    </button>
                  </div>
                </div>
              </div>

              {/* Mobile-only bottom action bar */}
              <div className="sm:hidden bg-gray-900 p-3 border-t border-gray-700">
                <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-semibold text-sm transition-colors duration-200">
                  Contact Agent
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </section>
    </>
  );
};

export default HeroSection;