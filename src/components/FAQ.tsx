import React, { useState } from 'react';
import { MOCK_FAQS } from '../data/mockData';
import { HelpCircle, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white text-[#111827]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold bg-emerald-100 text-[#0B3B24] px-3.5 py-1.5 rounded-full mb-3">
            <HelpCircle className="w-4 h-4 text-emerald-700" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3B24]">Everything You Need to Know About Trust & Direct Pay</h2>
          <p className="text-gray-600 mt-2 text-base">
            Clear answers for Zimbabweans in the UK, South Africa, Diaspora and locally.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {MOCK_FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-gray-50 border border-gray-200 rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-left p-6 flex items-center justify-between font-bold text-gray-900 text-base sm:text-lg hover:bg-gray-100/80 transition-colors"
                >
                  <span className="flex items-center pr-4">
                    <ShieldCheck className="w-5 h-5 text-emerald-700 mr-3 flex-shrink-0" />
                    {faq.question}
                  </span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-emerald-700 flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />}
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-gray-600 text-sm leading-relaxed border-t border-gray-200/60 mt-2 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
