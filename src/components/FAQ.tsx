import { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export default function FAQ() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation();
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: "When is my assessment payment due before they become delinquent?",
      answer: "Assesments are delinquent if not payed within 45 days of the Ranch's Annual Shareholders Meeting. Assessment payments are typically due annually."
    },
       {
      question: "If I pay late what are the penalties?",
      answer: 'Late payments may incur additional fees and interest charges. Details are set forth in the Ranch\'s "Policy Concerning Payment of Legally Required Assessment Fees".'
    },
    
    {
      question: "How much are the annual assessments?",
      answer: "The amount of annual assessment can be expected to increase from year to year based on inflationary costs. Special assessments can also be levied from time to time based on unexpected exigencies that might arise. In 2025, the annual member assessments were set at $800 per property."
      
    },
    {
      question: "What do the assessments pay for?",
      answer: "The assessments are used to maintain the Ranch's private roads, other common areas including gates, and other miscellaneous corporate expenses (i.e. insurance, accounting fees, etc.)."
    },
    {
      question: "When and Where is the annual ranch meeting held?",
      answer: "The annual ranch meeting is typically held in February each year at Bolton Hall in Tujunga, California. The exact date and time are announced in advance to all members."
    },
    {
      question: "Who is required to pay assessments?",
      answer: "All owners of properties located on the Ranch are automatically members of the Ranch corporation and are required to pay annual assessments."
    },
   
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 bg-white" ref={sectionRef}>
      <div className="container-ranch">
        <div className="flex items-center justify-center mb-12">
          <HelpCircle className="text-[var(--ranch-green-500)] mr-4" size={36} />
          <h2 className={`text-3xl font-bold text-[var(--ranch-green-600)] scroll-animate scroll-fade-in ${sectionVisible ? 'visible' : ''}`}>
            Frequently Asked Questions
          </h2>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className={`scroll-animate scroll-slide-up ${sectionVisible ? 'visible' : ''}`}>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div 
                  key={index}
                  className="bg-[var(--ranch-cream-50)] border border-[var(--ranch-cream-300)] rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-[var(--ranch-cream-100)] transition-colors duration-200"
                    aria-expanded={openFAQ === index}
                    aria-label={`${openFAQ === index ? 'Collapse' : 'Expand'} FAQ: ${faq.question}`}
                  >
                    <h3 className="font-semibold text-[var(--ranch-green-700)] pr-4">
                      {faq.question}
                    </h3>
                    {openFAQ === index ? (
                      <ChevronUp className="text-[var(--ranch-green-500)] flex-shrink-0" size={20} />
                    ) : (
                      <ChevronDown className="text-[var(--ranch-green-500)] flex-shrink-0" size={20} />
                    )}
                  </button>
                  
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      openFAQ === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="px-6 pb-4">
                      <div className="border-t border-[var(--ranch-cream-300)] pt-4">
                        <p className="text-[var(--ranch-cream-800)] leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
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