import React from 'react';
import { ShieldCheck, MessageCircle, Heart } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <>
      {/* Floating WhatsApp Quick-Chat Button */}
      <div className="fixed bottom-16 sm:bottom-6 right-6 z-40">
        <a
          href="https://wa.me/263714063945?text=Hello%20ZimProof%20Direct,%20I%20need%20assistance."
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-2xl flex items-center space-x-2 transition-all transform hover:scale-105 border-2 border-amber-400 group"
        >
          <MessageCircle className="w-6 h-6 text-amber-300 animate-pulse" />
          <span className="hidden sm:inline font-bold text-sm">WhatsApp Help</span>
        </a>
      </div>

      {/* Main Footer */}
      <footer className="bg-[#0B3B24] text-white pb-20 sm:pb-12 pt-16 border-t border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-emerald-900/60">
            
            {/* Col 1: Brand */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow">
                  <ShieldCheck className="w-6 h-6 text-[#0B3B24]" />
                </div>
                <div className="font-extrabold text-xl tracking-tight flex items-center">
                  <span>ZimProof</span>
                  <span className="ml-1.5 px-2 py-0.5 text-xs bg-amber-400 text-[#0B3B24] rounded-full font-bold uppercase">Direct</span>
                </div>
              </div>
              <p className="text-emerald-200 text-sm leading-relaxed max-w-sm">
                The zero-custody find, verify & direct-pay platform connecting Zimbabweans in the UK, South Africa, Diaspora and locally with verified hardware, solar, and agro suppliers.
              </p>
              <div className="flex items-center space-x-2 text-xs text-amber-300 font-semibold">
                <span>🟢 Harare • Mutare • Mutasa • Rusape • Bulawayo</span>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="font-bold text-sm uppercase tracking-wider text-amber-400">Quick Navigation</h4>
              <ul className="space-y-2 text-sm text-emerald-100">
                <li>
                  <button onClick={() => { setActiveTab('home'); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="hover:text-amber-300 transition-colors">
                    Home & How It Works
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveTab('prices'); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="hover:text-amber-300 transition-colors">
                    Verified Prices & Stock Board
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveTab('tracker'); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="hover:text-amber-300 transition-colors">
                    Live Requests Tracker
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveTab('partner'); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="hover:text-amber-300 transition-colors">
                    Become a Verified Partner
                  </button>
                </li>
                <li>
                  <button onClick={() => { setActiveTab('faq'); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="hover:text-amber-300 transition-colors">
                    FAQ & Trust Guide
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Secure Direct Pay */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="font-bold text-sm uppercase tracking-wider text-amber-400">Zero-Custody Guarantee</h4>
              <p className="text-xs text-emerald-200 leading-relaxed">
                We never hold cash or act as an intermediary wallet. You pay registered corporate store tills and bank accounts directly.
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                <span className="text-[11px] bg-emerald-900/80 text-emerald-200 px-2.5 py-1 rounded border border-emerald-700">InnBucks</span>
                <span className="text-[11px] bg-emerald-900/80 text-emerald-200 px-2.5 py-1 rounded border border-emerald-700">EcoCash Merchant</span>
                <span className="text-[11px] bg-emerald-900/80 text-emerald-200 px-2.5 py-1 rounded border border-emerald-700">CABS Nostro</span>
                <span className="text-[11px] bg-emerald-900/80 text-emerald-200 px-2.5 py-1 rounded border border-emerald-700">Stanbic</span>
              </div>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-300 space-y-4 sm:space-y-0">
            <p>© {new Date().getFullYear()} ZimProof Direct. All rights reserved. Built for Zimbabwe.</p>
            <p className="flex items-center space-x-1">
              <span>Made with</span>
              <Heart className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>for the Zimbabwean Diaspora</span>
            </p>
          </div>

        </div>
      </footer>
    </>
  );
};
