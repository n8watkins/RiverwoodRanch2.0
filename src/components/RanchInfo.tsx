import { 
  Users, 
  DollarSign, 
  ChevronRight,
  Landmark,
  FileText
} from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import OptimizedImage from "./OptimizedImage";

export default function RanchInfo() {
  const { ref: participationRef, isVisible: participationVisible } = useScrollAnimation();
  const { ref: duesRef, isVisible: duesVisible } = useScrollAnimation();
  const { ref: historyRef, isVisible: historyVisible } = useScrollAnimation();


  return (
    <div id="ranch-info">
      {/* Dues Collection Section */}
      <section className="section-padding bg-white" data-section="dues" ref={duesRef}>
        <div className="container-ranch">
          <div className="flex items-center justify-center mb-8">
            <DollarSign className="text-[var(--ranch-green-500)] mr-4" size={36} />
            <h2 className="heading-2">Mandatory Payment of Assessments</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className={`scroll-animate scroll-slide-up ${duesVisible ? 'visible' : ''}`}>
              <div className="rounded-xl overflow-hidden shadow-xl h-64 md:h-80 lg:h-96 transform hover:scale-105 transition-transform duration-300">
                <OptimizedImage
                  src="/images/ranch/gate-photo.png" 
                  alt="Ranch gate entrance" 
                  className="object-cover w-full h-full"
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
            
            <div className={`scroll-animate scroll-slide-up ${duesVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
              <h2 className="text-xl font-semibold text-[var(--ranch-cream-800)] mb-6">
                All property owners on the Ranch are required to pay road assessment fees. See the Ranch Assessment Policy and the importance of prompt payment below.
              </h2>
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => {
                      window.open("https://drive.google.com/file/d/1rFokSiZUQNDPKOCSiixSXOse907tSU0s/view", "_blank");
                    }}
                    className="btn-outline"
                    >
                    Assessment Policy
                    <ChevronRight className="ml-2" size={20} />
                  </button>
                   <button 
                    onClick={() => {
                      window.open("https://drive.google.com/file/d/1D-SfjYmzac_9xm_2u8roM1AqpE1XcyhL/view", "_blank");
                    }}
                    className="btn-outline"
                    >
                    Message Regarding Prompt Payment
                    <ChevronRight className="ml-2" size={20} />
                  </button>
                </div>
                
                <p className="text-[var(--ranch-cream-700)] text-sm leading-relaxed">
                  For detailed instructions on payment methods and procedures, please review the guide below.
                </p>
                
                <button 
                  onClick={() => {
                    window.open("https://drive.google.com/file/d/1nt7tRXgU0nLrdIQvHCOA5BKVA-KouRu9/view?usp=sharing", "_blank");
                  }}
                  className="btn-outline w-full sm:w-auto"
                  >
                  How to Pay Assessments
                  <ChevronRight className="ml-2" size={20} />
                </button>
              </div>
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
            <h2 className="text-xl font-semibold text-[var(--ranch-cream-800)] leading-relaxed mb-6">
                All owners of properties located on the Ranch are automatically members of the Ranch 
                corporation and are encouraged to attend the annual meetings.
              </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className={`scroll-animate scroll-slide-up ${participationVisible ? 'visible' : ''}`}>
            <div className=" pt-4">
                  <h4 className="text-lg xl:text-xl font-semibold text-[var(--ranch-cream-800)] mb-4">Meeting Agenda:</h4>
                  <ul className="space-y-3 text-base xl:text-lg text-[var(--ranch-cream-700)]">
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
                  <span className="italic text-sm">(Meeting Time and Location are subject to change)</span>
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
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={() => {
                        window.open("https://drive.google.com/file/d/1cfqUSMddoRvrU-oZfXdOG0ZTM3JH1OaB/view", "_blank");
                      }}
                      className="btn-outline"
                    >
                      By-Laws
                      <ChevronRight className="ml-2" size={20} />
                    </button>
                    <button 
                      onClick={() => {
                        window.open("https://drive.google.com/file/d/1fWU0DYRxK4KqDRbeIBZneSUjNt9wo3PI/view", "_blank");
                      }}
                      className="btn-outline"
                    >
                      <FileText className="mr-2" size={20} />
                      Proxy Form
                      <ChevronRight className="ml-2" size={20} />
                    </button>
                  </div>
                  <p className="text-sm italic mt-4">
                    If you cannot attend the meeting, please sign a proxy form so another person can vote on your behalf
                  </p>
               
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
              <div className="bg-white rounded-xl p-6 shadow-lg border border-[var(--ranch-cream-300)]">
                <h3 className="heading-4 mb-4">Legal Framework</h3>
                <h2 className="text-xl font-semibold text-[var(--ranch-cream-800)] mb-6">
                  The payment of Ranch assessments is mandated by the California Civil Code.
                </h2>
                <button 
                  onClick={() => {
                    window.open("https://drive.google.com/file/d/1e1lgSTABLrnnqelCPDycslbhNXMF-4yc/view?usp=sharing", "_blank");
                  }}
                  className="btn-outline w-full mb-6"
                >
                  2009 Memorandum
                  <ChevronRight className="ml-2" size={20} />
                </button>
                
                <p className="text-sm text-[var(--ranch-cream-600)] italic mb-4">
                  For your reference, the "2009 Memorandum" provides  detailed analysis of the legal documents below.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button 
                    onClick={() => {
                      window.open("https://drive.google.com/file/d/14zzyPhworBbC-LOMh5-jo4lQFk6QjTQ5/view?usp=sharing", "_blank");
                    }}
                    className="btn-outline w-full !px-3 text-sm"
                  >
                    1986 Court Order*
                    <ChevronRight className="ml-2" size={20} />
                  </button>
                  <button 
                    onClick={() => {
                      window.open("https://drive.google.com/file/d/1dOVfG9MYIM2PAKYITpciOHGT9IoGC5C7/view", "_blank");
                    }}
                    className="btn-outline w-full !px-3 text-sm"
                  >
                    1947 Easement Deed
                    <ChevronRight className="ml-2" size={20} />
                  </button>
                  <button 
                    onClick={() => {
                      window.open("https://drive.google.com/file/d/1m8yHdsCOzEn6_kG5cc0qD6B7zxgJT2GN/view", "_blank");
                    }}
                    className="btn-outline w-full !px-3 text-sm"
                  >
                    1949 Indenture
                    <ChevronRight className="ml-2" size={20} />
                  </button>
                  <button 
                    onClick={() => {
                      window.open("https://drive.google.com/file/d/14bKxgamH4FVVAMZ9dK6r_YU8HOiOXyDd/view", "_blank");
                    }}
                    className="btn-outline w-full !px-3 text-sm"
                  >
                    1949 Amendment of Articles
                    <ChevronRight className="ml-2" size={20} />
                  </button>
                </div>
                
                <p className="mt-4 italic">*Full Version of 1986 Court Order available in <a href="#document" className="text-[var(--ranch-green-600)] hover:text-[var(--ranch-green-700)] underline">Quick Document Access</a></p>
              </div>
            </div>
            
            <div className={`scroll-animate scroll-slide-up ${historyVisible ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
              <div className="rounded-xl overflow-hidden shadow-lg h-80 md:h-96 lg:h-[500px] transform hover:scale-105 transition-transform duration-300">
                <OptimizedImage
                  src="/images/ranch/tractor.jpg" 
                  alt="Ranch maintenance tractor" 
                  className="object-cover object-center w-full h-full"
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}