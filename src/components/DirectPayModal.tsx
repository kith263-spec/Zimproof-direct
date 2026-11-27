import React from 'react';
import { ProductItem } from '../types';
import { X, ShieldCheck, DollarSign, MapPin, CheckCircle2, MessageCircle } from 'lucide-react';

interface DirectPayModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export const DirectPayModal: React.FC<DirectPayModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  const handleWhatsAppPay = () => {
    const text = encodeURIComponent(
      `Hello ZimProof Direct! 👋\n\nI want to get the direct-pay invoice for:\n- Item: ${product.name}\n- Price: $${product.priceUSD.toFixed(2)} ${product.unit}\n- Supplier: ${product.supplier} (${product.town})\n- Till / Bank Info: ${product.tillNumber}\n\nPlease guide me through the live verification and dispatch process.`
    );
    window.open(`https://wa.me/263714063945?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-200 animate-in fade-in zoom-in duration-200">
        
        {/* Modal Header */}
        <div className="bg-[#0B3B24] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold bg-amber-400 text-[#0B3B24] px-3 py-1 rounded-full mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Official Supplier Direct-Pay Invoice</span>
          </div>
          <h3 className="text-xl font-extrabold">{product.name}</h3>
          <p className="text-emerald-200 text-xs mt-1 flex items-center">
            <MapPin className="w-3.5 h-3.5 text-amber-400 mr-1" />
            {product.supplier} • {product.town}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {/* Price Box */}
          <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200 flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-600 block">Verified Store Price</span>
              <span className="text-2xl font-black text-[#0B3B24]">${product.priceUSD.toFixed(2)}</span>
              <span className="text-xs text-gray-500 ml-1">/ {product.unit}</span>
            </div>
            <div className="text-right">
              <span className="text-xs bg-emerald-600 text-white font-bold px-2.5 py-1 rounded-lg">
                Zero Middleman Fee
              </span>
            </div>
          </div>

          {/* Till Number / Payment Info */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
              Verified Corporate Till / Account Number
            </label>
            <div className="bg-gray-50 border border-gray-300 rounded-xl p-4 font-mono text-sm font-bold text-[#0B3B24] select-all flex items-center justify-between">
              <span>{product.tillNumber || 'InnBucks / EcoCash Merchant Verified Code #89210'}</span>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-sans px-2 py-0.5 rounded">Verified Safe</span>
            </div>
            <p className="text-[11px] text-gray-500">You pay this official till number directly. ZimProof Direct never holds your money.</p>
          </div>

          {/* Steps */}
          <div className="space-y-2 text-xs text-gray-700">
            <div className="font-bold text-gray-900">How Direct-Pay Works:</div>
            <div className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>Click WhatsApp below to confirm stock availability with our field agent in {product.town}.</span>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>Send payment directly to the official supplier till shown above.</span>
            </div>
            <div className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>Receive live WhatsApp video proof & GPS photos before dispatch.</span>
            </div>
          </div>

          {/* WhatsApp CTA */}
          <button
            onClick={handleWhatsAppPay}
            className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-bold py-3.5 px-6 rounded-xl text-sm shadow-lg flex items-center justify-center space-x-2 transition-all"
          >
            <MessageCircle className="w-5 h-5 text-emerald-300" />
            <span>Confirm & Proceed on WhatsApp</span>
          </button>

        </div>

      </div>
    </div>
  );
};
