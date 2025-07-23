import { FileText, Eye, Download } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import documentsData from "@/data/records.json";

export default function Document() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation();

  const documents = documentsData;

  return (
    <section id="document" className="py-16 bg-[var(--ranch-cream-100)]" ref={sectionRef}>
      <div className="container-ranch">
        <div className="flex items-center justify-center mb-12">
          <FileText className="text-[var(--ranch-green-500)] mr-4" size={36} />
          <h2 className={`text-3xl font-bold text-[var(--ranch-green-600)] scroll-animate scroll-fade-in ${sectionVisible ? 'visible' : ''}`}>
            Quick Document Access
          </h2>
        </div>
        
        <div className="max-w-7xl mx-auto">
          <div className={`scroll-animate scroll-slide-up ${sectionVisible ? 'visible' : ''}`}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {documents.map((doc, index) => (
                <div 
                  key={doc.id}
                  className="bg-[var(--ranch-cream-100)] p-6 rounded-xl border border-[var(--ranch-cream-300)] hover:shadow-lg transition-all duration-300 flex flex-col"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-grow">
                    <h4 className="text-lg font-semibold text-[var(--ranch-green-600)] mb-1">{doc.title}</h4>
                    <p className="text-sm text-[var(--ranch-cream-800)] mb-4 leading-relaxed">
                      {doc.description}
                    </p>
                  </div>
                    
                    <div className="flex gap-3 mt-auto">
                      <button 
                        onClick={() => {
                          if (doc.viewLink) {
                            window.open(doc.viewLink, '_blank');
                          }
                        }}
                        disabled={!doc.viewLink}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-white border border-[var(--ranch-green-500)] text-[var(--ranch-green-600)] rounded-lg hover:bg-[var(--ranch-green-50)] transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Eye size={16} />
                        View
                      </button>
                      
                      <button 
                        onClick={() => {
                          if (doc.downloadLink) {
                            window.location.href = doc.downloadLink;
                          }
                        }}
                        disabled={!doc.downloadLink}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-[var(--ranch-green-500)] text-white rounded-lg hover:bg-[var(--ranch-green-600)] transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Download size={16} />
                        Download
                      </button>
                    </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}