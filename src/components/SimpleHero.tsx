import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { scrollToElement } from "@/lib/utils";
import OptimizedImage from "./OptimizedImage";

const ranchImages = [
  "/images/ranch/ranch1.webp",
  "/images/ranch/ranch2.webp", 
  "/images/ranch/ranch3.webp",
  "/images/ranch/ranch4.webp",
  "/images/ranch/ranch5.webp",
  "/images/ranch/ranch6.webp",
  "/images/ranch/ranch7.webp"
];

export default function SimpleHero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % ranchImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Hero Text Section - Full viewport on mobile */}
      <section 
        id="home" 
        className="relative min-h-screen sm:min-h-[70vh] md:min-h-[80vh] flex items-start animate-fade-in overflow-hidden mt-0"
        style={{ 
          marginTop: '0',
          backgroundColor: 'var(--ranch-green-800)'
        }}
      >
        {/* Background Images Carousel - Only visible on larger screens */}
        <div className="absolute inset-0 hidden sm:block" style={{ backgroundColor: 'transparent' }}>
          {ranchImages.map((image, index) => (
            <div
              key={image}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <OptimizedImage
                src={image}
                alt={`Riverwood Ranch view ${index + 1}`}
                className="w-full h-full object-cover"
                loading={index === 0 ? "eager" : "lazy"}
                fetchpriority={index === 0 ? "high" : "auto"}
                sizes="100vw"
              />
            </div>
          ))}
        </div>

        <div className="relative z-10 text-white w-full flex justify-center sm:justify-start items-center sm:items-end min-h-full pt-24 sm:pt-32 sm:pb-40 px-4 sm:px-6 md:px-8 2xl:pl-[10rem]">
        <div className="animate-slide-up flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-0 bg-transparent sm:bg-[var(--ranch-green-800)]/90 p-0 sm:p-4 rounded-lg w-full sm:w-auto justify-center sm:justify-start">
            {/* Tractor Image - Show on mobile, hide on larger screens */}
            <div className="flex-shrink-0 block sm:hidden mb-4">
              <OptimizedImage
                src="/images/ranch/tractor_yellow.png" 
                alt="Yellow tractor" 
                className="w-48 h-48 object-contain"
                loading="eager"
              />
            </div>

            {/* Text Content */}
            <div className="text-center xs:text-center sm:text-left max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
              <h1 className="text-4xl sm:text-3xl md:text-4xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight">
                Welcome to <br /><span className="text-[var(--ranch-gold-500)]">Riverwood Ranch</span>
              </h1>
              <h2 className="text-lg sm:text-base md:text-lg lg:text-lg xl:text-xl 2xl:text-xl mb-4 sm:mb-6 font-medium">
                A private community in <br className="block sm:hidden" />Southern California.
              </h2>
              <div className="flex flex-col sm:flex-row gap-4 xs:justify-center sm:justify-start">
                <button 
                  className="bg-white text-[var(--ranch-green-600)] px-6 py-3 rounded-lg font-semibold hover:bg-[var(--ranch-cream-100)] transition-all duration-300 hover:-translate-y-0.5 animate-scale-in inline-flex items-center justify-center gap-2"
                  onClick={() => scrollToElement('about')}
                >
                  Learn More <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            {/* Tractor Image - Show on larger screens, hide on mobile */}
            <div className="flex-shrink-0 hidden sm:block">
              <OptimizedImage
                src="/images/ranch/tractor_yellow.png" 
                alt="Yellow tractor" 
                className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-48 lg:h-48 xl:w-52 xl:h-52 2xl:w-64 2xl:h-64 object-contain"
                loading="eager"
              />
            </div>
          </div>
        </div>

        {/* Carousel Indicators - Only show on desktop where carousel is visible */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 hidden sm:block">
          <div className="flex gap-1 bg-black/20 backdrop-blur-sm rounded-full px-2 py-1">
            {ranchImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className="w-11 h-11 p-4 flex items-center justify-center transition-all duration-300 hover:bg-black/10 rounded-full"
                aria-label={`Go to image ${index + 1}`}
              >
                <span className={`block rounded-full transition-all duration-300 ${
                  index === currentImageIndex 
                    ? 'bg-[var(--ranch-gold-400)] w-3 h-3' 
                    : 'bg-[var(--ranch-green-800)] hover:bg-[var(--ranch-green-700)] w-2 h-2'
                }`} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section - Separate section on mobile */}
      <section className="block sm:hidden min-h-[50vh] relative">
        <div className="relative h-full min-h-[50vh]">
          {ranchImages.map((image, index) => (
            <div
              key={image}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentImageIndex ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <OptimizedImage
                src={image}
                alt={`Riverwood Ranch view ${index + 1}`}
                className="w-full h-full object-cover"
                loading={index === 0 ? "eager" : "lazy"}
                fetchpriority={index === 0 ? "high" : "auto"}
                sizes="100vw"
              />
            </div>
          ))}
        </div>

        {/* Carousel Indicators for mobile gallery */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20">
          <div className="flex gap-1 bg-black/20 backdrop-blur-sm rounded-full px-2 py-1">
            {ranchImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className="w-11 h-11 p-4 flex items-center justify-center transition-all duration-300 hover:bg-black/10 rounded-full"
                aria-label={`Go to image ${index + 1}`}
              >
                <span className={`block rounded-full transition-all duration-300 ${
                  index === currentImageIndex 
                    ? 'bg-[var(--ranch-gold-400)] w-3 h-3' 
                    : 'bg-[var(--ranch-green-800)] hover:bg-[var(--ranch-green-700)] w-2 h-2'
                }`} />
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}