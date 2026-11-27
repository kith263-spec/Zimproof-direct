import React, { useState } from 'react';
import { Category, PartnerApplication } from '../types';
import { Store, ShieldCheck, CheckCircle2, TrendingUp, DollarSign, Send } from 'lucide-react';

interface PartnerOnboardingProps {
  onAddPartner: (partner: PartnerApplication) => void;
}

export const PartnerOnboarding: React.FC<PartnerOnboardingProps> = ({ onAddPartner }) => {
  const [shopName, setShopName] = useState('');
  const [town, setTown] = useState('Mutare');
  const [category, setCategory] = useState<Category>('Solar & Power');
  const [ownerName, setOwnerName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [agreedCommission, setAgreedCommission] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopName || !ownerName || !whatsapp || !agreedCommission) {
      alert('Please fill in all required fields and accept the partner agreement.');
      return;
    }

    const partnerApp: PartnerApplication = {
      id: `partner-${Date.now().toString().slice(-4)}`,
      shopName,
      town,
      category,
      ownerName,
      whatsapp,
      agreedCommission,
      submittedAt: 'Just now'
    };

    onAddPartner(partnerApp);
    setSuccess(true);
  };

  return (
    <section className="py-12 bg-gradient-to-b from-[#0B3B24] to-[#072517] text-white min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold bg-amber-400 text-[#0B3B24] px-3.5 py-1.5 rounded-full mb-3 shadow">
            <Store className="w-4 h-4" />
            <span>Verified Hardware & Agro Supplier Network</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold">Become a Verified ZimProof Direct Partner</h2>
          <p className="text-emerald-100 mt-3 text-base">
            Get guaranteed USD cash buyers from the UK, South Africa, USA and local Zimbabwe directly to your hardware shop, solar store, or agro-dealer with zero upfront advertising cost.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          <div className="bg-emerald-950/80 border border-emerald-700/60 rounded-2xl p-6 backdrop-blur-sm">
            <div className="w-12 h-12 rounded-xl bg-amber-400/10 text-amber-400 flex items-center justify-center mb-4">
              <DollarSign className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white mb-2">Guaranteed USD Buyers</h3>
            <p className="text-xs text-emerald-200 leading-relaxed">
              Diaspora families buy directly from your till. No bad cheques, no delayed payments—direct USD cash or official corporate mobile pay.
            </p>
          </div>

          <div className="bg-emerald-950/80 border border-emerald-700/60 rounded-2xl p-6 backdrop-blur-sm">
            <div className="w-12 h-12 rounded-xl bg-amber-400/10 text-amber-400 flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white mb-2">Zero Upfront Cost</h3>
            <p className="text-xs text-emerald-200 leading-relaxed">
              List your stock for free. You only cover a transparent 5%–8% referral commission when closed sales are completed at your store.
            </p>
          </div>

          <div className="bg-emerald-950/80 border border-emerald-700/60 rounded-2xl p-6 backdrop-blur-sm">
            <div className="w-12 h-12 rounded-xl bg-amber-400/10 text-amber-400 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white mb-2">Verified Store Credibility</h3>
            <p className="text-xs text-emerald-200 leading-relaxed">
              Earn the trust of thousands of buyers looking for verified hardware stores in Mutare, Mutasa, Rusape, and Harare.
            </p>
          </div>

        </div>

        {/* Onboarding Form Container */}
        <div className="bg-white text-[#111827] rounded-3xl shadow-2xl p-6 sm:p-10 border border-gray-200">
          
          <div className="border-b border-gray-200 pb-4 mb-6">
            <h3 className="text-2xl font-extrabold text-[#0B3B24]">Partner Supplier Application Form</h3>
            <p className="text-xs text-gray-500 mt-1">Fill in your shop details below. Our field verification team will contact you on WhatsApp within 24 hours.</p>
          </div>

          {success ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-[#0B3B24]">Application Submitted Successfully!</h4>
              <p className="text-gray-600 text-sm max-w-md mx-auto">
                Thank you, {ownerName}. Our verification officer for {town} will message {whatsapp} to verify your shop license and till details.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="bg-[#0B3B24] text-white font-bold px-6 py-3 rounded-xl text-xs"
              >
                Register Another Branch
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    Shop / Business Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder="e.g. Manicaland Hardware & Building"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3B24]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    Town / City / Suburb *
                  </label>
                  <select
                    value={town}
                    onChange={(e) => setTown(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3B24]"
                  >
                    <option value="Mutare">Mutare CBD / Sakubva / Chikanga</option>
                    <option value="Mutasa">Mutasa (Hauna / Mandeya)</option>
                    <option value="Rusape">Rusape</option>
                    <option value="Harare">Harare (Southerton / CBD / Msasa)</option>
                    <option value="Bulawayo">Bulawayo</option>
                    <option value="Other">Other Town</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    Primary Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e: any) => setCategory(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3B24]"
                  >
                    <option value="Solar & Power">Solar & Power Equipment</option>
                    <option value="Building Materials">Building Materials & Cement</option>
                    <option value="Farming & Agro">Farming Inputs & Agro-Veterinary</option>
                    <option value="Borehole & Water">Borehole & Water Pumps</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    Owner / Manager Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="e.g. Farai Mukundi"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3B24]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                  Official Shop WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="e.g. +263 77 200 0000"
                  className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3B24]"
                />
              </div>

              {/* Agreement Checkbox */}
              <div className="flex items-start space-x-3 bg-emerald-50/60 p-4 rounded-2xl border border-emerald-200">
                <input
                  type="checkbox"
                  required
                  checked={agreedCommission}
                  onChange={(e) => setAgreedCommission(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-gray-300 text-[#0B3B24] focus:ring-[#0B3B24]"
                />
                <span className="text-xs text-gray-700 leading-relaxed">
                  I confirm that our shop is legally registered in Zimbabwe, has verified corporate till numbers / bank accounts, and agrees to pay a 5%–8% referral commission on successfully closed diaspora and local sales referred by ZimProof Direct.
                </span>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-[#0B3B24] font-extrabold py-4 rounded-2xl text-base shadow-lg flex items-center justify-center space-x-2"
              >
                <Send className="w-5 h-5" />
                <span>Submit Partner Application</span>
              </button>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
