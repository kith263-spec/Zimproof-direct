import React from 'react';
import { ClipboardList, ShieldCheck, Camera, XCircle, CheckCircle, ArrowRight } from 'lucide-react';

interface HowItWorksProps {
  onRequestClick: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onRequestClick }) => {
  return (
    <section className="py-16 bg-[#FAFAFA] text-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest bg-emerald-100 text-[#0B3B24] px-3 py-1 rounded-full">
            The Zero-Custody Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B3B24] mt-3">
            How ZimProof Direct Works in 3 Simple Steps
          </h2>
          <p className="text-gray-600 mt-2 text-base">
            Designed specifically for Zimbabweans in the UK, South Africa, Diaspora and locally who demand transparency and accountability.
          </p>
        </div>

        {/* 3-Step Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative mb-20">
          
          {/* Step 1 */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-200 relative group hover:shadow-md transition-shadow">
            <div className="absolute -top-5 left-8 w-10 h-10 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-[#0B3B24] font-black text-lg flex items-center justify-center shadow-lg">
              1
            </div>
            <div className="mt-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0B3B24] flex items-center justify-center mb-4">
                <ClipboardList className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0B3B24] mb-2">Submit What You Need</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Tell us the item, brand, and town (e.g., Mutasa, Mutare, Harare, Rusape). Our local agents source 3 real shop quotes within 2 hours.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100 text-xs font-semibold text-emerald-700 flex items-center">
              <span>Free quote • No commitment</span>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-200 relative group hover:shadow-md transition-shadow">
            <div className="absolute -top-5 left-8 w-10 h-10 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-[#0B3B24] font-black text-lg flex items-center justify-center shadow-lg">
              2
            </div>
            <div className="mt-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0B3B24] flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0B3B24] mb-2">Pay Official Supplier Till</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We never hold your cash. You send payment directly to the verified hardware or agro-shop&apos;s official corporate till or bank account.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100 text-xs font-semibold text-emerald-700 flex items-center">
              <span>InnBucks • EcoCash • Nostro Bank</span>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-200 relative group hover:shadow-md transition-shadow">
            <div className="absolute -top-5 left-8 w-10 h-10 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-[#0B3B24] font-black text-lg flex items-center justify-center shadow-lg">
              3
            </div>
            <div className="mt-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#0B3B24] flex items-center justify-center mb-4">
                <Camera className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0B3B24] mb-2">Get Live WhatsApp Proof</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Our agent visits the shop at pickup or dispatch, conducts a live video call or sends timestamped GPS photos before releasing items.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100 text-xs font-semibold text-emerald-700 flex items-center">
              <span>Absolute accountability</span>
            </div>
          </div>

        </div>

        {/* Old Way vs ZimProof Way Comparison Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="bg-[#0B3B24] text-white p-6 sm:p-8 text-center">
            <h3 className="text-2xl sm:text-3xl font-extrabold">The Old Way vs. The ZimProof Direct Way</h3>
            <p className="text-emerald-200 text-sm mt-2 max-w-2xl mx-auto">
              Why diaspora families and local builders are switching to transparent direct supplier payments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            
            {/* Old Way (Red / Warning) */}
            <div className="p-6 sm:p-8 bg-red-50/40">
              <div className="flex items-center space-x-2 text-red-700 font-bold mb-6 text-lg">
                <XCircle className="w-6 h-6 text-red-500" />
                <span>The Risky Old Way (Sending Cash)</span>
              </div>
              <ul className="space-y-4 text-sm text-gray-700">
                <li className="flex items-start space-x-3">
                  <span className="text-red-500 font-bold mt-0.5">✕</span>
                  <span>Sending cash or USD via unverified runners or relatives with no receipts.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-red-500 font-bold mt-0.5">✕</span>
                  <span>Inflated prices and mysterious extra fees added by middlemen.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-red-500 font-bold mt-0.5">✕</span>
                  <span>No way to verify if cement bags or solar panels actually reached the homestead.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-red-500 font-bold mt-0.5">✕</span>
                  <span>Constant anxiety, broken promises, and damaged goods with zero recourse.</span>
                </li>
              </ul>
            </div>

            {/* ZimProof Way (Green / Trust) */}
            <div className="p-6 sm:p-8 bg-emerald-50/50">
              <div className="flex items-center space-x-2 text-[#0B3B24] font-bold mb-6 text-lg">
                <CheckCircle className="w-6 h-6 text-emerald-600" />
                <span>The ZimProof Direct Way</span>
              </div>
              <ul className="space-y-4 text-sm text-gray-800 font-medium">
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                  <span>Direct payment into official corporate store tills & merchant codes.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                  <span>3 competitive local shop quotes in 2 hours for maximum USD value.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                  <span>Live WhatsApp video call & GPS photo verification at dispatch.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-emerald-600 font-bold mt-0.5">✓</span>
                  <span>Zero middleman cash holding. Complete peace of mind guaranteed.</span>
                </li>
              </ul>
            </div>

          </div>

          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-gray-600 font-medium">Ready to experience transparent sourcing in Mutare, Mutasa, Harare or Rusape?</span>
            <button
              onClick={onRequestClick}
              className="bg-[#0B3B24] hover:bg-[#082a1a] text-white font-bold px-6 py-2.5 rounded-xl text-xs flex items-center space-x-2 shadow"
            >
              <span>Get Your Free Quote Now</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
