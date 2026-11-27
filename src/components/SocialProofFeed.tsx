import React from 'react';
import { MOCK_VERIFICATIONS } from '../data/mockData';
import { CheckCircle2, MapPin, Clock, Quote } from 'lucide-react';

export const SocialProofFeed: React.FC = () => {
  return (
    <section className="py-16 bg-white text-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest bg-emerald-100 text-[#0B3B24] px-3 py-1 rounded-full">
            Diaspora Trust & Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3B24] mt-3">
            Real Verifications From UK, SA & Diaspora Families
          </h2>
          <p className="text-gray-600 mt-2 text-base">
            See how Zimbabweans abroad are successfully sourcing building materials, solar, and agro-inputs back home with total confidence.
          </p>
        </div>

        {/* 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_VERIFICATIONS.map(story => (
            <div
              key={story.id}
              className="bg-gray-50 border border-gray-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              {/* Top verification badge */}
              <div className="absolute top-0 right-0 bg-emerald-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl flex items-center space-x-1">
                <CheckCircle2 className="w-3 h-3 text-amber-300" />
                <span>Verified Delivery</span>
              </div>

              <div>
                {/* Buyer info */}
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-900 text-amber-400 font-extrabold text-lg flex items-center justify-center shadow-inner">
                    {story.buyerName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0B3B24] text-base">{story.buyerName}</h4>
                    <p className="text-xs text-gray-500 font-medium">Ordering from <span className="text-emerald-700 font-semibold">{story.location}</span></p>
                  </div>
                </div>

                {/* Item & Destination */}
                <div className="bg-white rounded-2xl p-4 border border-gray-200 mb-4 space-y-2 text-xs">
                  <div className="flex justify-between text-gray-700 font-medium">
                    <span>Item Sourced:</span>
                    <span className="text-gray-900 font-bold text-right">{story.item}</span>
                  </div>
                  <div className="flex justify-between text-gray-700 font-medium">
                    <span className="flex items-center"><MapPin className="w-3 h-3 text-emerald-700 mr-1" /> Destination:</span>
                    <span className="text-[#0B3B24] font-bold">{story.destinationTown}</span>
                  </div>
                  <div className="flex justify-between text-gray-700 font-medium">
                    <span className="flex items-center"><Clock className="w-3 h-3 text-emerald-700 mr-1" /> Quote Speed:</span>
                    <span className="text-emerald-700 font-bold">{story.quoteTimeHours} Hours</span>
                  </div>
                </div>

                {/* Testimonial Quote */}
                <div className="relative pt-2 text-gray-700 text-sm leading-relaxed italic">
                  <Quote className="w-6 h-6 text-emerald-200 absolute -top-1 -left-2 -z-10" />
                  &ldquo;{story.testimonial}&rdquo;
                </div>
              </div>

              {/* Footer date */}
              <div className="mt-6 pt-4 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
                <span>Completed {story.date}</span>
                <span className="text-emerald-700 font-bold">WhatsApp Verified ✅</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
