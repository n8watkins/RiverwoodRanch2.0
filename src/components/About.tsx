import { 
  Home, 
  SquareEqual, 
  Network, 
  MapPin, 
  Shield, 
  Users, 
  Leaf, 
  TrafficCone, 
  ChevronRight
} from "lucide-react";
import { scrollToElement } from "@/lib/utils";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export default function About() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation();

  return (
    <section id="about" className="section-padding bg-[var(--ranch-cream-100)]" ref={sectionRef}>
      <div className="container-ranch">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className={`lg:w-1/2 scroll-animate scroll-slide-up ${sectionVisible ? 'visible' : ''}`}>
            <h2 className="heading-2 mb-8">About Riverwood Ranch</h2>
            <div className="space-y-6 text-[var(--ranch-cream-800)] leading-relaxed">
              <p>
                Riverwood Ranch is a private community based corporation established in 1947 to maintain the private roads serving 37 properties in Sunland, California. Located adjacent to the Angeles National Forest, at the base of the beautiful San Gabriel Mountains, in the City of Los Angeles, the Ranch combines the tranquility of nature with the convenience of city proximity.
              </p>
              
             
            </div>
            
            <div className={`bg-white p-6 rounded-xl border border-[var(--ranch-cream-300)] shadow-lg mt-8 scroll-animate scroll-scale-in ${sectionVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
              <h3 className="heading-4 mb-4 text-[var(--ranch-green-600)]">Our Mission</h3>
              <p className="text-[var(--ranch-cream-800)] leading-relaxed">
                To maintain and improve the shared roadways and common areas of Riverwood Ranch, ensuring safe access for all property owners while preserving the natural environment and fostering a sense of community.
              </p>
            </div>
          </div>
          
          <div className={`lg:w-1/2 scroll-animate scroll-slide-up ${sectionVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <div className="rounded-xl overflow-hidden shadow-xl h-80 mb-8 transform hover:scale-105 transition-transform duration-300">
              <img 
                src="/images/ranch/20250413_111926.jpg" 
                alt="Beautiful view of Riverwood Ranch community" 
                className="object-cover w-full h-full"
              />
            </div>
            
          </div>
        </div>
        
        {/* Service Cards Row */}
        <div className="mt-16" ref={cardsRef}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`bg-white p-6 rounded-xl shadow-lg border border-[var(--ranch-cream-300)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 scroll-animate scroll-scale-in ${cardsVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
              <div className="flex items-center mb-4">
                <SquareEqual className="text-[var(--ranch-green-500)] mr-3 flex-shrink-0" size={24} />
                <h4 className="font-semibold text-[var(--ranch-green-700)] text-lg">Dues Collection</h4>
              </div>
              <p className="text-[var(--ranch-cream-700)] leading-relaxed mb-4">Efficient management of community dues to fund essential maintenance operations.</p>
              <button 
                onClick={() => {
                  // Navigate directly to dues section
                  const duesSection = document.querySelector('[data-section="dues"]');
                  if (duesSection) {
                    duesSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                }}
                className="text-[var(--ranch-green-600)] hover:text-[var(--ranch-green-700)] font-medium inline-flex items-center gap-1 transition-all duration-300 group"
              >
                Learn More 
                <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
            
            <div className={`bg-white p-6 rounded-xl shadow-lg border border-[var(--ranch-cream-300)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 scroll-animate scroll-scale-in ${cardsVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
              <div className="flex items-center mb-4">
                <TrafficCone className="text-[var(--ranch-green-500)] mr-3 flex-shrink-0" size={24} />
                <h4 className="font-semibold text-[var(--ranch-green-700)] text-lg">Road Maintenance</h4>
              </div>
              <p className="text-[var(--ranch-cream-700)] leading-relaxed mb-4">Regular upkeep and improvement of all shared roadways within the ranch property.</p>
              <button 
                onClick={() => {
                  // Navigate directly to roads section
                  const roadsSection = document.querySelector('[data-section="roads"]');
                  if (roadsSection) {
                    roadsSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                }}
                className="text-[var(--ranch-green-600)] hover:text-[var(--ranch-green-700)] font-medium inline-flex items-center gap-1 transition-all duration-300 group"
              >
                Learn More 
                <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
            
            <div className={`bg-white p-6 rounded-xl shadow-lg border border-[var(--ranch-cream-300)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 scroll-animate scroll-scale-in ${cardsVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.5s' }}>
              <div className="flex items-center mb-4">
                <Users className="text-[var(--ranch-green-500)] mr-3 flex-shrink-0" size={24} />
                <h4 className="font-semibold text-[var(--ranch-green-700)] text-lg">Community Participation</h4>
              </div>
              <p className="text-[var(--ranch-cream-700)] leading-relaxed mb-4">Encouraging active involvement of all residents in community events and decision-making processes.</p>
              <button 
                onClick={() => {
                  // Navigate directly to participation section
                  const participationSection = document.querySelector('[data-section="participation"]');
                  if (participationSection) {
                    participationSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                }}
                className="text-[var(--ranch-green-600)] hover:text-[var(--ranch-green-700)] font-medium inline-flex items-center gap-1 transition-all duration-300 group"
              >
                Learn More 
                <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}