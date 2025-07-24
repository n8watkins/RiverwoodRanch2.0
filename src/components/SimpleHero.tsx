import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { scrollToElement } from "@/lib/utils";

const ranchImages = [
  "/images/ranch/ranch1.jpg",
  "/images/ranch/ranch2.jpg", 
  "/images/ranch/ranch3.jpg",
  "/images/ranch/ranch4.jpg",
  "/images/ranch/ranch5.jpg",
  "/images/ranch/ranch6.jpg",
  "/images/ranch/ranch7.jpg"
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
    <section 
      id="home" 
      className="relative min-h-[70vh] md:min-h-[80vh] flex items-center animate-fade-in overflow-hidden mt-0"
      style={{ marginTop: '0' }}
    >
      {/* Background Images Carousel */}
      <div className="absolute inset-0">
        {ranchImages.map((image, index) => (
          <div
            key={image}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image}
              alt={`Riverwood Ranch view ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 text-white px-4 sm:px-6 md:px-8 lg:pl-[10rem] lg:pr-12 xl:pl-[10rem] xl:pr-16 2xl:pl-[35rem] 2xl:pr-16 flex justify-start items-center min-h-full">
        <div className="animate-slide-up flex items-center gap-6 bg-[var(--ranch-green-800)]/90 p-4 sm:p-6 md:p-8 rounded-lg">
          {/* Tractor Image */}
          <div className="flex-shrink-0">
            <img 
              src="/images/ranch/tractor_yellow.png" 
              alt="Yellow tractor" 
              className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 xl:w-64 xl:h-64 object-contain"
            />
          </div>
          
          {/* Text Content */}
          <div className="text-left max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight text-left">
              Welcome to <br className="sm:hidden" /><span className="text-[var(--ranch-gold-500)]">Riverwood Ranch</span>
            </h1>
            <h2 className="text-sm sm:text-base md:text-lg lg:text-xl mb-4 sm:mb-6">
              A private community in Southern California.
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-start">
              <button 
                className="bg-white text-[var(--ranch-green-600)] px-6 py-3 rounded-lg font-semibold hover:bg-[var(--ranch-cream-100)] transition-all duration-300 hover:-translate-y-0.5 animate-scale-in inline-flex items-center justify-center gap-2"
                onClick={() => scrollToElement('about')}
              
              >
                Learn More <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex space-x-2">
          {ranchImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentImageIndex 
                  ? 'bg-[var(--ranch-gold-400)] w-3 h-3' 
                  : 'bg-white/50 hover:bg-white/70'
              }`}
              aria-label={`Go to image ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}