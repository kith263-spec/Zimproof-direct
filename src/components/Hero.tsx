import React from 'react';
import { ShieldCheck, CheckCircle2, MapPin, Zap, ArrowRight, Store, DollarSign, Clock, Camera } from 'lucide-react';

interface HeroProps {
  onRequestClick: () => void;
  onBrowsePrices: () => void;
  onPartnerClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onRequestClick, onBrowsePrices, onPartnerClick }) => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#0B3B24] via-[#0D442A] to-[#072517] text-white pt-6 pb-16 lg:pt-12 lg:pb-24">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 -left-20 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Live Status Pill */}
            <div className="inline-flex items-center space-x-2 bg-emerald-950/80 border border-emerald-700/60 px-3.5 py-1.5 rounded-full text-xs sm:text-sm shadow-sm backdrop-blur-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-emerald-200 font-medium">Live Verification Active in Harare, Mutare & Mutasa</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
              Stop Sending Cash That Disappears.{' '}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200 bg-clip-text text-transparent">
                Pay Verified Suppliers Directly
              </span>{' '}
              & Get Photo Proof.
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-emerald-100 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              From 5kVA solar kits to 50kg cement bags—we get you 3 real shop quotes in 2 hours, you pay the supplier&apos;s official till directly, and we send live video/GPS proof before dispatch.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onRequestClick}
                className="w-full sm:w-auto bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-[#0B3B24] font-extrabold px-8 py-4 rounded-xl text-base shadow-xl transform hover:-translate-y-0.5 transition-all flex items-center justify-center space-x-2 group"
              >
                <span>I Need Something Sourced (Free Quote)</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={onPartnerClick}
                className="w-full sm:w-auto bg-emerald-800/80 hover:bg-emerald-800 text-emerald-100 font-semibold px-6 py-4 rounded-xl text-base border border-emerald-600/60 shadow-md backdrop-blur-sm transition-all flex items-center justify-center space-x-2"
              >
                <Store className="w-5 h-5 text-amber-400" />
                <span>I Supply Goods / Partner</span>
              </button>
            </div>

            {/* Quick stats note */}
            <div className="pt-2 flex items-center justify-center lg:justify-start space-x-6 text-xs text-emerald-300">
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>100% Zero-Custody</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Trusted by UK & SA Diaspora</span>
              </div>
            </div>

          </div>

          {/* Right Column: Live Proof Preview Card */}
          <div className="lg:col-span-5">
            <div className="relative bg-emerald-950/90 border border-emerald-700/60 rounded-2xl p-5 sm:p-6 shadow-2xl backdrop-blur-xl">
              
              {/* Badge */}
              <div className="absolute -top-3.5 right-6 bg-gradient-to-r from-amber-400 to-amber-500 text-[#0B3B24] text-xs font-black px-3.5 py-1 rounded-full shadow-lg flex items-center space-x-1">
                <Camera className="w-3.5 h-3.5" />
                <span>LIVE VERIFIED DISPATCH</span>
              </div>

              {/* Card Header */}
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-xl overflow-hidden bg-emerald-900 border border-emerald-600 flex-shrink-0">
                  <img 
                    src="https://images.unsplash.com/photo-1509391365360-e282f3f0a14f?auto=format&fit=crop&w=200&q=80" 
                    alt="Solar Panel Verification" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="text-xs text-emerald-300 font-medium">Manicaland Hardware Direct • Mutare</div>
                  <h3 className="text-white font-bold text-base">550W Monocrystalline Panels x4</h3>
                </div>
              </div>

              {/* Details Box */}
              <div className="bg-emerald-900/60 rounded-xl p-3.5 space-y-2.5 text-xs border border-emerald-800/80 mb-4">
                <div className="flex justify-between text-emerald-200">
                  <span className="flex items-center"><DollarSign className="w-3.5 h-3.5 text-amber-400 mr-1" /> Paid Direct to Supplier Till:</span>
                  <span className="font-semibold text-white">InnBucks #89214 ($460)</span>
                </div>
                <div className="flex justify-between text-emerald-200">
                  <span className="flex items-center"><MapPin className="w-3.5 h-3.5 text-amber-400 mr-1" /> GPS Location:</span>
                  <span className="font-semibold text-white">Mutare CBD Branch Verified</span>
                </div>
                <div className="flex justify-between text-emerald-200">
                  <span className="flex items-center"><Clock className="w-3.5 h-3.5 text-amber-400 mr-1" /> Sourced & Verified In:</span>
                  <span className="font-semibold text-amber-400">1 Hour 15 Mins</span>
                </div>
              </div>

              {/* Verification Status Banner */}
              <div className="bg-emerald-900/90 border border-emerald-600/50 rounded-xl p-3 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-7 h-7 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                    ✓
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">WhatsApp Proof Sent to Buyer in Leeds</p>
                    <p className="text-[10px] text-emerald-300">Serial numbers verified & truck loaded</p>
                  </div>
                </div>
                <span className="text-xs bg-amber-400/20 text-amber-300 px-2 py-1 rounded font-bold">SUCCESS</span>
              </div>

              {/* Action prompt inside card */}
              <div className="mt-4 pt-3 border-t border-emerald-900 text-center">
                <button
                  onClick={onBrowsePrices}
                  className="text-xs text-amber-400 font-semibold hover:underline flex items-center justify-center space-x-1 mx-auto"
                >
                  <span>Browse live catalog with verified store tills</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Trust Strip: 4 icon-backed badges */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-emerald-900/60">
          
          <div className="bg-emerald-900/40 border border-emerald-800/60 rounded-xl p-4 flex items-start space-x-3 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-lg bg-amber-400/10 text-amber-400 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Zero Middleman Cash</h4>
              <p className="text-xs text-emerald-300 mt-0.5">You pay the official store till directly. We never hold your cash.</p>
            </div>
          </div>

          <div className="bg-emerald-900/40 border border-emerald-800/60 rounded-xl p-4 flex items-start space-x-3 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-lg bg-amber-400/10 text-amber-400 flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Live GPS & Photo Proof</h4>
              <p className="text-xs text-emerald-300 mt-0.5">Real-time WhatsApp video and GPS verification before dispatch.</p>
            </div>
          </div>

          <div className="bg-emerald-900/40 border border-emerald-800/60 rounded-xl p-4 flex items-start space-x-3 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-lg bg-amber-400/10 text-amber-400 flex items-center justify-center flex-shrink-0">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">Direct Mobile/Bank Pay</h4>
              <p className="text-xs text-emerald-300 mt-0.5">EcoCash, InnBucks, CABS Nostro, Stanbic, or swipe in-store.</p>
            </div>
          </div>

          <div className="bg-emerald-900/40 border border-emerald-800/60 rounded-xl p-4 flex items-start space-x-3 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-lg bg-amber-400/10 text-amber-400 flex items-center justify-center flex-shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white">2-Hour Quote Turnaround</h4>
              <p className="text-xs text-emerald-300 mt-0.5">3 competitive shop quotes delivered straight to your WhatsApp.</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
