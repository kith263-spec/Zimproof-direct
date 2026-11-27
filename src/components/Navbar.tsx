import React from 'react';
import { ShieldCheck, MessageCircle, Menu, X, Package, Search, Store, ClipboardList, HelpCircle, Navigation } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onRequestClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onRequestClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <>
      {/* Sticky Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-[#0B3B24] text-white shadow-md border-b border-[#0B3B24]/20">
        {/* Top Live Verification Ticker Bar */}
        <div className="bg-[#082a1a] text-xs py-1.5 px-4 text-emerald-100 flex items-center justify-between border-b border-emerald-900/40">
          <div className="flex items-center space-x-2 overflow-hidden whitespace-nowrap">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-medium">Live Verification Active: Harare, Mutare, Mutasa, Rusape & Bulawayo</span>
          </div>
          <div className="hidden md:flex items-center space-x-4 text-emerald-200">
            <span>⚡ 2-Hour Quote Turnaround</span>
            <span>🔒 Zero Middleman Cash Holding</span>
            <span className="text-amber-400 font-semibold">USD Direct Pay</span>
          </div>
        </div>

        {/* Main Nav Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg transform group-hover:scale-105 transition-transform border border-amber-400/50">
              <img src="/src/assets/images/zimproof_logo_1795767544041.jpg" alt="ZimProof Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-extrabold text-lg sm:text-xl tracking-tight flex items-center">
                <span>ZimProof</span>
                <span className="ml-1.5 px-2 py-0.5 text-xs bg-amber-400 text-[#0B3B24] rounded-full font-bold uppercase tracking-wider shadow-sm">Direct</span>
              </div>
              <p className="text-[10px] text-emerald-200 tracking-wide font-medium hidden sm:block">Zero-Custody Sourcing & Direct Supplier Pay</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'home' ? 'bg-emerald-900/60 text-amber-400 font-semibold' : 'text-emerald-100 hover:bg-emerald-900/40 hover:text-white'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveTab('prices')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
                activeTab === 'prices' ? 'bg-emerald-900/60 text-amber-400 font-semibold' : 'text-emerald-100 hover:bg-emerald-900/40 hover:text-white'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>Verified Prices</span>
            </button>
            <button
              onClick={() => setActiveTab('tracking')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
                activeTab === 'tracking' ? 'bg-emerald-900/60 text-amber-400 font-semibold' : 'text-emerald-100 hover:bg-emerald-900/40 hover:text-white'
              }`}
            >
              <Navigation className="w-4 h-4 text-amber-400" />
              <span>Live Map Tracking</span>
            </button>
            <button
              onClick={() => setActiveTab('tracker')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
                activeTab === 'tracker' ? 'bg-emerald-900/60 text-amber-400 font-semibold' : 'text-emerald-100 hover:bg-emerald-900/40 hover:text-white'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>Live Requests Tracker</span>
            </button>
            <button
              onClick={() => setActiveTab('partner')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
                activeTab === 'partner' ? 'bg-emerald-900/60 text-amber-400 font-semibold' : 'text-emerald-100 hover:bg-emerald-900/40 hover:text-white'
              }`}
            >
              <Store className="w-4 h-4" />
              <span>Become a Partner</span>
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1.5 ${
                activeTab === 'faq' ? 'bg-emerald-900/60 text-amber-400 font-semibold' : 'text-emerald-100 hover:bg-emerald-900/40 hover:text-white'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>FAQ & Trust</span>
            </button>
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href="https://wa.me/263714063945?text=Hello%20ZimProof%20Direct,%20I%20need%20help%20sourcing%20goods%20in%20Zimbabwe."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-700/80 hover:bg-emerald-700 text-white px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all border border-emerald-600 shadow-sm"
            >
              <MessageCircle className="w-4 h-4 text-emerald-300" />
              <span>WhatsApp</span>
            </a>
            <button
              onClick={() => (window as any).openAdminModal?.()}
              className="bg-emerald-950 hover:bg-black text-amber-300 border border-amber-400/50 px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Admin Portal</span>
            </button>
            <button
              onClick={onRequestClick}
              className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-[#0B3B24] font-bold px-4 py-2 rounded-xl text-xs sm:text-sm shadow-md transform hover:scale-[1.02] transition-all flex items-center space-x-1.5"
            >
              <Package className="w-4 h-4" />
              <span>Get Free Quote</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <button
              onClick={onRequestClick}
              className="bg-amber-400 text-[#0B3B24] font-bold px-3 py-1.5 rounded-lg text-xs"
            >
              Quote
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-emerald-200 hover:text-white hover:bg-emerald-950"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#082a1a] border-t border-emerald-900 px-4 pt-3 pb-5 space-y-2">
            <button
              onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${activeTab === 'home' ? 'bg-emerald-900 text-amber-400' : 'text-emerald-100'}`}
            >
              Home
            </button>
            <button
              onClick={() => { setActiveTab('prices'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${activeTab === 'prices' ? 'bg-emerald-900 text-amber-400' : 'text-emerald-100'}`}
            >
              Verified Prices & Stock
            </button>
            <button
              onClick={() => { setActiveTab('tracking'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${activeTab === 'tracking' ? 'bg-emerald-900 text-amber-400' : 'text-emerald-100'}`}
            >
              Live Map Tracking & GPS Proof
            </button>
            <button
              onClick={() => { setActiveTab('tracker'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${activeTab === 'tracker' ? 'bg-emerald-900 text-amber-400' : 'text-emerald-100'}`}
            >
              Live Requests Tracker
            </button>
            <button
              onClick={() => { setActiveTab('partner'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${activeTab === 'partner' ? 'bg-emerald-900 text-amber-400' : 'text-emerald-100'}`}
            >
              Become a Verified Partner
            </button>
            <button
              onClick={() => { setActiveTab('faq'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${activeTab === 'faq' ? 'bg-emerald-900 text-amber-400' : 'text-emerald-100'}`}
            >
              FAQ & Trust Guide
            </button>
            <div className="pt-2 border-t border-emerald-900/60 flex flex-col space-y-2">
              <button
                onClick={() => { (window as any).openAdminModal?.(); setMobileMenuOpen(false); }}
                className="w-full bg-emerald-950 text-amber-300 text-center py-2.5 rounded-lg text-sm font-bold flex items-center justify-center space-x-2 border border-amber-400/40"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Portal</span>
              </button>
              <a
                href="https://wa.me/263714063945?text=Hello%20ZimProof%20Direct"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-800 text-white text-center py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Sticky Bottom Mobile Navigation Bar (Native App Feel) */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B3B24] border-t border-emerald-950 text-white px-2 py-1.5 flex justify-around items-center shadow-2xl">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg text-[10px] ${activeTab === 'home' ? 'text-amber-400 font-bold bg-emerald-900/60' : 'text-emerald-200'}`}
        >
          <ShieldCheck className="w-5 h-5 mb-0.5" />
          <span>Home</span>
        </button>
        <button
          onClick={() => setActiveTab('prices')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg text-[10px] ${activeTab === 'prices' ? 'text-amber-400 font-bold bg-emerald-900/60' : 'text-emerald-200'}`}
        >
          <Search className="w-5 h-5 mb-0.5" />
          <span>Prices</span>
        </button>
        <button
          onClick={onRequestClick}
          className="flex flex-col items-center py-1 px-3 rounded-lg text-[11px] text-[#0B3B24] font-extrabold bg-amber-400 shadow-md transform -translate-y-2 border-2 border-white rounded-full p-2"
        >
          <Package className="w-5 h-5 text-[#0B3B24]" />
          <span>Quote</span>
        </button>
        <button
          onClick={() => setActiveTab('tracker')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg text-[10px] ${activeTab === 'tracker' ? 'text-amber-400 font-bold bg-emerald-900/60' : 'text-emerald-200'}`}
        >
          <ClipboardList className="w-5 h-5 mb-0.5" />
          <span>Tracker</span>
        </button>
        <button
          onClick={() => setActiveTab('partner')}
          className={`flex flex-col items-center py-1 px-3 rounded-lg text-[10px] ${activeTab === 'partner' ? 'text-amber-400 font-bold bg-emerald-900/60' : 'text-emerald-200'}`}
        >
          <Store className="w-5 h-5 mb-0.5" />
          <span>Partner</span>
        </button>
      </div>
    </>
  );
};
