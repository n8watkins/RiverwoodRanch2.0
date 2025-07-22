import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { scrollToElement } from "@/lib/utils";

const ranchImages = [
  "/images/ranch/20250413_111902.jpg",
  "/images/ranch/20250413_111912.jpg", 
  "/images/ranch/20250413_111926.jpg",
  "/images/ranch/20250413_112119.jpg",
  "/images/ranch/20250413_112158.jpg"
];

export default function SimpleHero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % ranchImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const scrollToContact = () => {
    scrollToElement("contact");
  };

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

      <div className="absolute inset-0 bg-gradient-to-r from-[var(--ranch-green-800)] from-20% via-[var(--ranch-green-700)]/80 via-60% to-[var(--ranch-green-600)]/30 to-80%"></div>
      <div className="container-ranch relative z-10 text-white">
        <div className="max-w-3xl animate-slide-up text-left">
          <h1 className="heading-1 text-white mb-6 leading-tight text-left">
            Welcome to Riverwood Ranch
          </h1>
          <p className="text-xl md:text-2xl mb-8 leading-relaxed text-white/90 font-light text-left">
            A serene community in the heart of Southern California
          </p>
         
          <div className="flex flex-col sm:flex-row gap-4 justify-start">
            <button 
              className="bg-white text-[var(--ranch-green-600)] px-6 py-3 rounded-lg font-semibold hover:bg-[var(--ranch-cream-100)] transition-all duration-300 hover:-translate-y-0.5 animate-scale-in inline-flex items-center justify-center gap-2"
              onClick={() => scrollToElement('about')}
              style={{ animationDelay: '0.6s' }}
            >
              Learn More <ChevronRight className="h-4 w-4" />
            </button>
            
            <button 
              className="btn-secondary animate-scale-in"
              onClick={scrollToContact}
              style={{ animationDelay: '0.8s' }}
            >
              Contact Us
              <ChevronRight className="ml-2 h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-6 left-6 md:left-[var(--spacing-lg)] z-20">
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