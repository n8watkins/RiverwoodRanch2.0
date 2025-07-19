import { Mail, MapPin } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export default function Contact() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation();
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation();

  return (
    <section id="contact" className="py-16 bg-white" ref={sectionRef}>
      <div className="container-ranch">
        <h2 className={`text-3xl font-bold mb-12 text-center text-[var(--ranch-green-600)] pt-6 scroll-animate scroll-fade-in ${sectionVisible ? 'visible' : ''}`}>Contact Us</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className={`bg-[var(--ranch-cream-100)] p-8 rounded-xl shadow-lg scroll-animate scroll-slide-up ${sectionVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
              <div className="flex items-start">
                <div className="flex-shrink-0 mr-4">
                  <Mail className="text-[var(--ranch-green-500)]" size={28} />
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-[var(--ranch-green-600)]">Email</h4>
                  <p className="text-[var(--ranch-cream-800)] font-medium">board@riverwoodranch.org</p>
                  <p className="text-sm text-[var(--ranch-cream-700)] mt-2">We aim to respond within 48 hours</p>
                </div>
              </div>
            </div>
            
            <div className={`bg-[var(--ranch-cream-100)] p-8 rounded-xl shadow-lg scroll-animate scroll-slide-up ${sectionVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.4s' }}>
              <div className="flex items-start">
                <div className="flex-shrink-0 mr-4">
                  <MapPin className="text-[var(--ranch-green-500)]" size={28} />
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-[var(--ranch-green-600)]">Mailing Address</h4>
                  <p className="text-[var(--ranch-cream-800)] font-medium">Riverwood Ranch</p>
                  <p className="text-[var(--ranch-cream-800)] font-medium">P.O. Box 146</p>
                  <p className="text-[var(--ranch-cream-800)] font-medium">Sunland, CA 91040</p>
                </div>
              </div>
            </div>
          </div>
          
          <div ref={imageRef} className={`scroll-animate scroll-scale-in ${imageVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.3s' }}>
            <div className="rounded-xl overflow-hidden shadow-xl">
              <img 
                src="/images/ranch/20250413_112119.jpg" 
                alt="Riverwood Ranch entrance" 
                className="w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}