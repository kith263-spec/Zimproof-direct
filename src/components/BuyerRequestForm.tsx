import React, { useState } from 'react';
import { Category, BuyerRequest } from '../types';
import { ShieldCheck, MessageCircle, Send, CheckCircle2, Zap, Building, Sprout, Droplets, HeartPulse } from 'lucide-react';

interface BuyerRequestFormProps {
  onAddRequest: (request: BuyerRequest) => void;
  prefilledItem?: string;
  prefilledCategory?: Category;
}

export const BuyerRequestForm: React.FC<BuyerRequestFormProps> = ({ onAddRequest, prefilledItem, prefilledCategory }) => {
  const [category, setCategory] = useState<Category>(prefilledCategory || 'Solar & Power');
  const [itemDescription, setItemDescription] = useState(prefilledItem || '');
  const [quantity, setQuantity] = useState('1 Unit / Bulk');
  const [town, setTown] = useState('Mutasa');
  const [buyerType, setBuyerType] = useState<'Diaspora (UK)' | 'Diaspora (SA)' | 'Diaspora (USA)' | 'Diaspora (Aus/Other)' | 'Local Zimbabwe'>('Diaspora (UK)');
  const [whatsapp, setWhatsapp] = useState('');
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const categoriesWithIcons: { id: Category | 'Medical / School Fees'; label: Category | 'Medical / School Fees'; icon: React.ReactNode }[] = [
    { id: 'Solar & Power', label: 'Solar & Power', icon: <Zap className="w-5 h-5 text-amber-500" /> },
    { id: 'Building Materials', label: 'Building Materials', icon: <Building className="w-5 h-5 text-amber-500" /> },
    { id: 'Farming & Agro', label: 'Farming & Agro', icon: <Sprout className="w-5 h-5 text-amber-500" /> },
    { id: 'Borehole & Water', label: 'Borehole & Water', icon: <Droplets className="w-5 h-5 text-amber-500" /> },
    { id: 'Medical / School Fees', label: 'Medical / School Fees', icon: <HeartPulse className="w-5 h-5 text-amber-500" /> }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemDescription.trim() || !whatsapp.trim()) {
      alert('Please fill in the item description and your WhatsApp number.');
      return;
    }

    const newReq: BuyerRequest = {
      id: `req-${Date.now().toString().slice(-4)}`,
      category: category === 'Medical / School Fees' ? 'Building Materials' : category,
      itemDescription,
      quantity,
      town,
      buyerType,
      whatsapp,
      createdAt: 'Just now',
      status: 'Pending 3 Quotes'
    };

    onAddRequest(newReq);
    setSubmittedSuccess(true);

    // Format WhatsApp message
    const waText = encodeURIComponent(
      `Hello ZimProof Direct! 👋\n\nI need a verified quote:\n- Category: ${category}\n- Item: ${itemDescription}\n- Quantity: ${quantity}\n- Delivery Town: ${town}\n- Buyer Location: ${buyerType}\n- WhatsApp: ${whatsapp}\n\nPlease send me 3 verified local shop quotes within 2 hours!`
    );

    // Open WhatsApp
    setTimeout(() => {
      window.open(`https://wa.me/263714063945?text=${waText}`, '_blank');
    }, 800);
  };

  return (
    <section id="quote-form" className="py-16 bg-gradient-to-b from-gray-50 to-emerald-900/5 text-[#111827]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Form Container */}
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
          
          {/* Header */}
          <div className="bg-[#0B3B24] text-white p-6 sm:p-8 text-center relative">
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold bg-amber-400 text-[#0B3B24] px-3 py-1 rounded-full mb-3 shadow">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Free 2-Hour Sourcing</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">Submit Your Sourcing Request</h2>
            <p className="text-emerald-100 text-sm mt-2 max-w-xl mx-auto">
              We check 3 verified local hardware or agro stores in Mutare, Mutasa, Rusape or Harare and send competitive USD prices straight to your WhatsApp.
            </p>
          </div>

          {submittedSuccess ? (
            <div className="p-10 text-center space-y-6">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-[#0B3B24]">Request Saved & WhatsApp Opened!</h3>
              <p className="text-gray-600 text-sm max-w-md mx-auto">
                Our team in Zimbabwe has received your request. You will receive 3 competitive quotes on WhatsApp within 2 hours.
              </p>
              <button
                onClick={() => setSubmittedSuccess(false)}
                className="bg-[#0B3B24] text-white font-bold px-6 py-3 rounded-xl text-xs hover:bg-[#082a1a] transition-all"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
              
              {/* Step 1: Select Category */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-3">
                  1. Select Category
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                  {categoriesWithIcons.map(cat => (
                    <button
                      type="button"
                      key={cat.id}
                      onClick={() => setCategory(cat.id)}
                      className={`p-3 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                        category === cat.id
                          ? 'border-[#0B3B24] bg-emerald-50/80 text-[#0B3B24] shadow-sm ring-2 ring-[#0B3B24]/20'
                          : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <div className="mb-2">{cat.icon}</div>
                      <span className="text-xs font-bold leading-snug">{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Exact Item & Quantity */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-8">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    2. Exact Item Needed & Specifications *
                  </label>
                  <input
                    type="text"
                    required
                    value={itemDescription}
                    onChange={(e) => setItemDescription(e.target.value)}
                    placeholder="e.g., 550W Solar Panel x4, 50kg Portland Cement x40"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3B24] text-gray-900"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    Quantity
                  </label>
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="e.g., 40 bags"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3B24] text-gray-900"
                  />
                </div>
              </div>

              {/* Step 3: Town & Buyer Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    3. Delivery Town / District in Zimbabwe *
                  </label>
                  <select
                    value={town}
                    onChange={(e) => setTown(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3B24] text-gray-900"
                  >
                    <option value="Mutasa">Mutasa (Hauna / Mandeya)</option>
                    <option value="Mutare">Mutare CBD / Suburbs</option>
                    <option value="Rusape">Rusape</option>
                    <option value="Harare">Harare / Chitungwiza</option>
                    <option value="Bulawayo">Bulawayo</option>
                    <option value="Other">Other Province / Town</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    4. Where Are You Ordering From? *
                  </label>
                  <select
                    value={buyerType}
                    onChange={(e: any) => setBuyerType(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3B24] text-gray-900"
                  >
                    <option value="Diaspora (UK)">Diaspora: United Kingdom (UK)</option>
                    <option value="Diaspora (SA)">Diaspora: South Africa (SA)</option>
                    <option value="Diaspora (USA)">Diaspora: United States (USA)</option>
                    <option value="Diaspora (Aus/Other)">Diaspora: Australia / Canada / Other</option>
                    <option value="Local Zimbabwe">Local Zimbabwe</option>
                  </select>
                </div>
              </div>

              {/* Step 4: WhatsApp Number */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                  5. Your WhatsApp Number (With Country Code) *
                </label>
                <div className="relative">
                  <MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600 w-5 h-5" />
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="e.g. +44 7900 123456 or +27 82 555 0192"
                    className="w-full bg-gray-50 border border-gray-300 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3B24] text-gray-900 font-medium"
                  />
                </div>
                <p className="text-[11px] text-gray-500 mt-1">We send your 3 verified shop quotes and video/GPS proof directly to this WhatsApp number.</p>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-500 hover:to-amber-700 text-[#0B3B24] font-extrabold py-4 px-6 rounded-2xl text-base shadow-xl transform hover:-translate-y-0.5 transition-all flex items-center justify-center space-x-2"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Request & Get 3 Quotes on WhatsApp</span>
                </button>
                <p className="text-center text-[11px] text-gray-500 mt-3">
                  🔒 Zero-custody guarantee. You pay the supplier&apos;s official till directly when you are ready.
                </p>
              </div>

            </form>
          )}

        </div>

      </div>
    </section>
  );
};
