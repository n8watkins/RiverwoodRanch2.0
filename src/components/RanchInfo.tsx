import { 
  Map, 
  Users, 
  DollarSign, 
  CreditCard, 
  FileText, 
  BookOpen,
  ChevronRight
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export default function RanchInfo() {
  const { ref: roadsRef, isVisible: roadsVisible } = useScrollAnimation();
  const { ref: participationRef, isVisible: participationVisible } = useScrollAnimation();
  const { ref: duesRef, isVisible: duesVisible } = useScrollAnimation();
  const { ref: recordsRef, isVisible: recordsVisible } = useScrollAnimation();

  const handleSectionClick = (link: string) => {
    // For now, just scroll to contact since these pages don't exist yet
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="ranch-info">
      {/* Ranch Roads Section */}
    <section className="section-padding bg-white" data-section="roads" ref={roadsRef}>
  <div className="container-ranch">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      
      <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <div className="rounded-xl overflow-hidden shadow-lg h-80">
          <img 
            src="/images/ranch/20250413_112024.jpg" 
            alt="Ranch private roads and pathways" 
            className="object-cover w-full h-full"
          />
        </div>
      </div>

      <div className="animate-slide-up">
        <div className="flex items-center justify-start mb-4">
          <Map className="text-[var(--ranch-green-500)] mr-4" size={36} />
          <h2 className="heading-2">Ranch Roads</h2>
        </div>
        <p className="text-[var(--ranch-cream-800)] text-lg leading-relaxed mb-6">
          Riverwood Ranch spans about 100 acres and maintains roughly 1.5 miles of private roads to ensure all property owners have safe, reliable access to their homes while preserving the area’s natural beauty.
        </p>
        <button 
          onClick={() => handleSectionClick("/maps")}
          className="btn-outline"
        >
          View Road Maps
          <ChevronRight className="ml-2" size={20} />
        </button>
      </div>

    </div>
  </div>
</section>



      {/* Ranch Member Participation Section */}
  <section className="section-padding bg-[var(--ranch-cream-100)]" data-section="participation" ref={participationRef}>
  <div className="container-ranch">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      <div className="animate-slide-up">
        <div className="flex items-center justify-start mb-4">
          <Users className="text-[var(--ranch-green-500)] mr-4" size={36} />
          <h2 className="heading-2">Ranch Member Participation</h2>
        </div>
        <h3 className="heading-4 mb-4">Member Expectations</h3>
        <p className="text-[var(--ranch-cream-800)] text-lg leading-relaxed mb-6">
          All owners of properties located on the Ranch are automatically members of the Ranch 
          corporation and are encouraged to attend the annual meetings
        </p>
            
              
              <div className="bg-white rounded-xl p-6 shadow-lg border border-[var(--ranch-cream-300)] animate-scale-in" style={{ animationDelay: '0.2s' }}>
                <h4 className="text-lg font-semibold text-[var(--ranch-green-600)] mb-4">Annual Ranch Meeting</h4>
                <div className="space-y-4 text-sm">
                  <div>
                    <span className="font-medium text-[var(--ranch-cream-800)]">Meeting Schedule: </span>
                    <span className="text-[var(--ranch-cream-700)]">February (annually)</span>
                  </div>
                  <div>
                    <span className="font-medium text-[var(--ranch-cream-800)]">Location: </span>
                    <span className="text-[var(--ranch-cream-800)] font-medium">Bolton Hall</span>
                    <div className="mt-1">
                      <a 
                        href="https://www.google.com/maps?rlz=1C1GCEA_enUS1137US1137&gs_lcrp=EgZjaHJvbWUyCQgAEEUYORiABDIQCAEQLhivARjHARiABBiOBTIHCAIQABiABDIHCAMQABiABDINCAQQLhivARjHARiABDINCAUQLhivARjHARiABDIHCAYQABiABDIHCAcQABiABDIHCAgQABiABNIBCDMwNDBqMGo3qAIAsAIA&um=1&ie=UTF-8&fb=1&gl=us&sa=X&geocode=KbnKpW1Q68KAMXOShkpaYlbU&daddr=10110+Commerce+Ave,+Tujunga,+CA+91042"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--ranch-green-600)] hover:text-[var(--ranch-green-700)] underline decoration-1 hover:decoration-2 transition-all duration-200"
                      >
                        10110 Commerce Ave, Tujunga, CA 91042
                      </a>
                    </div>
                      <ul className="space-y-3 text-[var(--ranch-cream-700)] mb-8">
                <li className="flex items-start">
                  <ChevronRight className="text-[var(--ranch-green-500)] mr-2 mt-1 flex-shrink-0" size={16} />
                  Election of officers for the year
                </li>
                <li className="flex items-start">
                  <ChevronRight className="text-[var(--ranch-green-500)] mr-2 mt-1 flex-shrink-0" size={16} />
                  Setting of mandatory assessments (e.g., road fees) for the year
                </li>
                <li className="flex items-start">
                  <ChevronRight className="text-[var(--ranch-green-500)] mr-2 mt-1 flex-shrink-0" size={16} />
                  Establishing priorities concerning the maintenance of Ranch roads and common areas for the year
                </li>
              </ul>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="rounded-xl overflow-hidden shadow-lg h-96">
                <img 
                  src="/images/ranch/20250413_112027.jpg" 
                  alt="Ranch community gathering area" 
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dues Collection Section */}
      <section className="section-padding bg-white" data-section="dues" ref={duesRef}>
        <div className="container-ranch">
          <div className="flex items-center mb-8">
            <DollarSign className="text-[var(--ranch-green-500)] mr-4" size={36} />
            <h2 className="heading-2">Ranch Dues</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="animate-slide-up">
              <h3 className="heading-4 mb-4">Mandatory Payment of Assessments</h3>
              <p className="text-[var(--ranch-cream-800)] text-lg leading-relaxed mb-6">
                The amount of annual assessment can be expected to increase from year to year based on inflationary costs.
                View our Ranch policies and processes regarding timely payment of 
                mandatory Ranch Road assessments.
              </p>
          
              <button 
                onClick={() => handleSectionClick("/assessments")}
                className="btn-outline mb-8"
              >
                View Assessment Policies
                <ChevronRight className="ml-2" size={20} />
              </button>
              
              <div className="text-[var(--ranch-cream-700)] text-sm italic">
                In 2025 the annual member assessments were set at $800 per property. 
              </div>
            </div>
            
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="heading-4 mb-4">How to Pay Assessments</h3>
              <p className="text-[var(--ranch-cream-800)] text-lg leading-relaxed mb-6">
                Currently assessments can be paid by Cash, Check, or Wire Transfer.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-[var(--ranch-cream-100)] rounded-xl p-6 border-l-4 border-[var(--ranch-green-500)]">
                  <h4 className="font-semibold text-[var(--ranch-green-600)] mb-3">Mail Checks to Ranch PO Box:</h4>
                  <p className="font-semibold text-[var(--ranch-cream-900)]">Riverwood Ranch</p>
                  <p className="text-[var(--ranch-cream-700)]">P.O. Box 146</p>
                  <p className="text-[var(--ranch-cream-700)]">Sunland, CA 91040</p>
                </div>
                
                <div className="bg-[var(--ranch-cream-100)] rounded-xl p-6 border-l-4 border-[var(--ranch-green-500)]">
                  <h4 className="font-semibold text-[var(--ranch-green-600)] mb-3">Wire Transfers via Zelle:</h4>
                  <p className="text-[var(--ranch-cream-800)] mb-2">Forward the amount over Zelle to our email:</p>
                  <p className="font-semibold text-[var(--ranch-green-700)] text-lg">riverwood@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ranch Records Section */}
      <section className="section-padding bg-[var(--ranch-cream-100)]" ref={recordsRef}>
        <div className="container-ranch">
          <div className="flex items-center mb-8">
            <FileText className="text-[var(--ranch-green-500)] mr-4" size={36} />
            <h2 className="heading-2">Ranch Records</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="animate-slide-up">
              <h3 className="heading-4 mb-4">Record Maintenance Responsibilities</h3>
              <p className="text-[var(--ranch-cream-800)] text-lg leading-relaxed mb-8">
                As a private community, we maintain comprehensive records of all important Ranch operations.
              </p>
              
              <div className="space-y-4">
                <button 
                  onClick={() => handleSectionClick("/records")}
                  className="block w-full text-left bg-white hover:bg-[var(--ranch-cream-100)] p-6 rounded-xl transition-all duration-300 border border-[var(--ranch-cream-300)] hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-[var(--ranch-green-600)] mb-1">Ranch Bylaws</h4>
                      <p className="text-[var(--ranch-cream-700)] text-sm">Click here to see a copy of the Ranch Bylaws</p>
                    </div>
                    <ChevronRight className="text-[var(--ranch-green-500)]" size={20} />
                  </div>
                </button>
                
                <button 
                  onClick={() => handleSectionClick("/history")}
                  className="block w-full text-left bg-white hover:bg-[var(--ranch-cream-100)] p-6 rounded-xl transition-all duration-300 border border-[var(--ranch-cream-300)] hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-[var(--ranch-green-600)] mb-1">Ranch History and Legal Matters</h4>
                      <p className="text-[var(--ranch-cream-700)] text-sm">Relevant historical Ranch records related to the creation of the Ranch corporation and the private roads, and California Superior Court orders mandating the payments of Ranch assessments</p>
                    </div>
                    <ChevronRight className="text-[var(--ranch-green-500)]" size={20} />
                  </div>
                </button>
              </div>
            </div>
            
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <h3 className="heading-4 mb-4">Quick Document Access</h3>
              <div className="bg-white rounded-xl p-6 shadow-lg border border-[var(--ranch-cream-300)]">
                <div className="space-y-4">
                  <a href="#" className="block text-[var(--ranch-green-600)] hover:text-[var(--ranch-green-700)] transition-colors font-medium">
                    Current Bylaws and CC&Rs (PDF)
                  </a>
                  <a href="#" className="block text-[var(--ranch-green-600)] hover:text-[var(--ranch-green-700)] transition-colors font-medium">
                    Annual Assessment Schedule (PDF)
                  </a>
                  <a href="#" className="block text-[var(--ranch-green-600)] hover:text-[var(--ranch-green-700)] transition-colors font-medium">
                    Meeting Minutes Archive (PDF)
                  </a>
                  <a href="#" className="block text-[var(--ranch-green-600)] hover:text-[var(--ranch-green-700)] transition-colors font-medium">
                    Road Maintenance Records (PDF)
                  </a>
                  <a href="#" className="block text-[var(--ranch-green-600)] hover:text-[var(--ranch-green-700)] transition-colors font-medium">
                    Historical Documents and Court Orders (PDF)
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}