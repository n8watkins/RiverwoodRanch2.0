import { 
  Users, 
  DollarSign, 
  CreditCard, 
  FileText, 
  BookOpen,
  ChevronRight,
  Landmark
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export default function RanchInfo() {
  const { ref: participationRef, isVisible: participationVisible } = useScrollAnimation();
  const { ref: duesRef, isVisible: duesVisible } = useScrollAnimation();
  const { ref: historyRef, isVisible: historyVisible } = useScrollAnimation();

  const handleSectionClick = (link: string) => {
    // For now, just scroll to contact since these pages don't exist yet
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="ranch-info">
      {/* Dues Collection Section */}
      <section className="section-padding bg-white" data-section="dues" ref={duesRef}>
        <div className="container-ranch">
          <div className="flex items-center justify-center mb-8">
            <DollarSign className="text-[var(--ranch-green-500)] mr-4" size={36} />
            <h2 className="heading-2">Mandatory Payment of Assessments</h2>
          </div>
          <div className={`scroll-animate scroll-slide-up ${duesVisible ? 'visible' : ''}`}>
            <p className="text-[var(--ranch-cream-800)] mb-4 text-center">
              All property owners on the Ranch are required to pay road assessment fees.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-4 justify-center">
              <button 
                onClick={handleSectionClick}
                className="btn-outline"
                >
                View Assessment Policies
                <ChevronRight className="ml-2" size={20} />
              </button>
               <button 
                onClick={handleSectionClick}
                className="btn-outline"
                >
                How to Pay Assessments
                <ChevronRight className="ml-2" size={20} />
              </button>
            </div>
            
          </div>
        </div>
      </section>

      {/* Participation of Ranch Members in Corporate Activities */}
      <section className="section-padding bg-[var(--ranch-cream-100)]" data-section="participation" ref={participationRef}>
        <div className="container-ranch">
          <div className="flex items-center justify-center mb-8">
            <Users className="text-[var(--ranch-green-500)] mr-4" size={36} />
            <h2 className="heading-2">Participation of Ranch Members in Corporate Activities</h2>
          </div>
            <p className="text-[var(--ranch-cream-800)] text-lg leading-relaxed mb-6">
                All owners of properties located on the Ranch are automatically members of the Ranch 
                corporation and are encouraged to attend the annual meetings.
              </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className={`scroll-animate scroll-slide-up ${participationVisible ? 'visible' : ''}`}>
            <div className=" pt-4">
                  <h5 className="font-medium text-[var(--ranch-cream-800)] mb-3">Meeting Agenda:</h5>
                  <ul className="space-y-2 text-[var(--ranch-cream-700)]">
                    <li className="flex items-start">
                      <ChevronRight className="text-[var(--ranch-green-500)] mr-2 mt-0.5 flex-shrink-0" size={16} />
                      Election of officers for the year
                    </li>
                    <li className="flex items-start">
                      <ChevronRight className="text-[var(--ranch-green-500)] mr-2 mt-0.5 flex-shrink-0" size={16} />
                      Setting of mandatory assessments (e.g., road fees) for the year
                    </li>
                    <li className="flex items-start">
                      <ChevronRight className="text-[var(--ranch-green-500)] mr-2 mt-0.5 flex-shrink-0" size={16} />
                      Establishing priorities concerning the maintenance of Ranch roads and common areas for the year
                    </li>
                      <li className="flex items-start">
                      <ChevronRight className="text-[var(--ranch-green-500)] mr-2 mt-0.5 flex-shrink-0" size={16} />
                      Approval of expenditures for the year
                    </li>
                  </ul>
                </div>
            
              
             
            </div>
            
            <div className={`scroll-animate scroll-slide-up ${participationVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
              <div className="bg-white rounded-xl p-6 shadow-lg border border-[var(--ranch-cream-300)]">
                <div className="mb-4">
                  <h4 className="text-lg font-semibold text-[var(--ranch-green-600)]">Annual Ranch Meeting</h4>
                  <span className="italic text-sm text-[var(--ranch-cream-600)]">(Meeting Time and Location are subject to change)</span>
                </div>
                <div className="space-y-4 mb-6">
                  <div>
                    <span className="font-medium text-[var(--ranch-cream-800)]">Meeting Schedule: </span>
                    <span className="text-[var(--ranch-cream-700)]">February (annually)</span>
                  </div>
                  <div>
                    <div className="mt-1">
                    <span className="font-medium text-[var(--ranch-cream-800)]">Location: </span>
                    
                      <a 
                        href="https://www.google.com/maps?rlz=1C1GCEA_enUS1137US1137&gs_lcrp=EgZjaHJvbWUyCQgAEEUYORiABDIQCAEQLhivARjHARiABBiOBTIHCAIQABiABDIHCAMQABiABDINCAQQLhivARjHARiABDINCAUQLhivARjHARiABDIHCAYQABiABDIHCAcQABiABDIHCAgQABiABNIBCDMwNDBqMGo3qAIAsAIA&um=1&ie=UTF-8&fb=1&gl=us&sa=X&geocode=KbnKpW1Q68KAMXOShkpaYlbU&daddr=10110+Commerce+Ave,+Tujunga,+CA+91042"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--ranch-green-600)] hover:text-[var(--ranch-green-700)] underline decoration-1 hover:decoration-2 transition-all duration-200"
                      >
                        <span className="text-[var(--ranch-cream-800)] font-medium">Bolton Hall: </span>
                        10110 Commerce Ave, Tujunga, CA 91042
                      </a>
                    </div>
                    
                  </div>
                   <button 
                onClick={() => handleSectionClick("/bylaws")}
                className="btn-outline"
              >
                View Ranch Bylaws
                <ChevronRight className="ml-2" size={20} />
              </button>
               
                </div>
                
              
              </div>
            </div>
            
          </div>
          

        </div>
      </section>

     
      {/* Ranch History and Legal Matters Section */}
      <section id="ranch-history" className="section-padding bg-white" ref={historyRef}>
        <div className="container-ranch">
          <div className="flex items-center justify-center mb-8">
            <Landmark className="text-[var(--ranch-green-500)] mr-4" size={36} />
            <h2 className="heading-2">Ranch History and Legal Matters</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className={`scroll-animate scroll-slide-up ${historyVisible ? 'visible' : ''}`}>
              <h3 className="heading-4 mb-4">Legal Framework</h3>
              <div className="bg-white rounded-xl p-6 shadow-lg border border-[var(--ranch-cream-300)]">
                <p className="text-[var(--ranch-cream-800)] mb-4">
                  The payment of Ranch assessments is mandated by the California Civil Code.
                </p>
                <button 
                  onClick={handleSectionClick}
                  className="btn-outline w-full"
                >
                  View Court Orders and Legal Documents
                  <ChevronRight className="ml-2" size={20} />
                </button>
              </div>
            </div>
            
            <div className={`scroll-animate scroll-slide-up ${historyVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
              <div className="rounded-xl overflow-hidden shadow-lg h-64 md:h-80">
                <img 
                  src="/images/ranch/tractor.jpg" 
                  alt="Ranch maintenance tractor" 
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}