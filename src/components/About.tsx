import { 
  ChevronRight,
  Map,
  FileText
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import OptimizedImage from "./OptimizedImage";

export default function About() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation();

  return (
    <section id="about" className="section-padding bg-[var(--ranch-cream-100)]" ref={sectionRef}>
      <div className="container-ranch">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className={`lg:w-1/2 scroll-animate scroll-slide-up ${sectionVisible ? 'visible' : ''}`}>
            <h2 className="heading-2 mb-8 text-center">About Riverwood Ranch</h2>
            <div className="space-y-6 text-[var(--ranch-cream-800)] leading-relaxed">
              <p>
                The Riverwood Ranch (the "Ranch") is a California corporation established in 1947 to maintain
                1-1/2 miles of private roads serving 37 properties in Sunland, California. The Ranch consists of
                about 100 acres of land and is situated adjacent to the Angeles National Forest, in the City of
                Los Angeles.
              </p>
              
              
              <p>
                Each year, normally in February, the Ranch holds a general meeting of its members to elect
corporate officers and vote on proposed expenditures and annual member assessments.  In
2025 the annual member assessments were set at $800 per property.  The amount of annual
assessment can be expected to increase from year to year based on inflationary costs.  Special
assessments can also be levied from time to time based on unexpected exigencies that might
arise.
              </p>
              <div className="bg-[var(--ranch-green-50)] border-l-4 border-[var(--ranch-green-500)] p-4 rounded-r-lg">
                <h3 className="font-semibold text-[var(--ranch-green-700)] mb-2">Ranch's Mission</h3>
                <p className="text-[var(--ranch-cream-800)] italic">
                  The Ranch's mission is to maintain its private roads and common areas (including gates) so as to 
                  ensure safe access for all Ranch property owners and residents.
                </p>
              </div>
            </div>

          </div>
          
          <div className={`lg:w-1/2 scroll-animate scroll-slide-up ${sectionVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <div className="rounded-xl overflow-hidden shadow-xl h-64 md:h-96 lg:h-[32rem] mb-8 transform hover:scale-105 transition-transform duration-300">
              <OptimizedImage
                src="/images/ranch/aboutRiverwood.webp" 
                alt="About Riverwood Ranch" 
                className="object-cover object-center w-full h-full"
                loading="eager"
                fetchpriority="high"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center">
              <button 
                onClick={() => {
                  window.open("https://drive.google.com/file/d/1MWWENXX8BF5r0lkHj7SIrb_22ig0LZ8l/view?usp=sharing", "_blank");
                }}
                className="btn-outline"
              >
                <Map className="mr-2" size={20} />
                View Street Map
                <ChevronRight className="ml-2" size={20} />
              </button>
              
              <button 
                onClick={() => {
                  const element = document.getElementById("document");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="btn-outline"
              >
                <FileText className="mr-2" size={20} />
                View Documents
                <ChevronRight className="ml-2" size={20} />
              </button>
            </div>
            
          </div>
        </div>


      </div>
    </section>
  );
}