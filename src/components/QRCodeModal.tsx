import React, { useState } from 'react';
import { ProductItem } from '../types';
import { X, QrCode, Copy, Check, ExternalLink, ShieldCheck, DollarSign, MapPin } from 'lucide-react';

interface QRCodeModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export const QRCodeModal: React.FC<QRCodeModalProps> = ({ product, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!product) return null;

  // Product shareable link
  const productUrl = `${window.location.origin}?product=${product.id}`;
  
  // Using reliable public QR code API (e.g. quickchart.io or chart.googleapis.com)
  const qrCodeImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(productUrl)}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(productUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-gray-200 animate-in fade-in zoom-in duration-200">
        
        {/* Modal Header */}
        <div className="bg-[#0B3B24] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="inline-flex items-center space-x-1.5 text-xs font-bold bg-amber-400 text-[#0B3B24] px-3 py-1 rounded-full mb-2">
            <QrCode className="w-4 h-4" />
            <span>Instant Direct-Pay QR Code</span>
          </div>
          <h3 className="text-xl font-extrabold">{product.name}</h3>
          <p className="text-emerald-200 text-xs mt-1 flex items-center">
            <MapPin className="w-3.5 h-3.5 text-amber-400 mr-1" />
            {product.supplier} • {product.town}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 text-center">
          
          {/* QR Code Display */}
          <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-3xl p-6 flex flex-col items-center justify-center shadow-inner">
            <div className="bg-white p-4 rounded-2xl shadow-md border border-gray-200">
              <img
                src={qrCodeImageUrl}
                alt={`QR Code for ${product.name}`}
                className="w-48 h-48 object-contain mx-auto"
              />
            </div>
            <p className="text-xs text-gray-500 mt-4">
              Scan with any smartphone camera to open product & direct-pay till instantly.
            </p>
          </div>

          {/* Price & Till info */}
          <div className="bg-emerald-50 rounded-2xl p-3 text-xs text-emerald-900 flex justify-between items-center font-bold">
            <span>Price: ${product.priceUSD.toFixed(2)} / {product.unit}</span>
            <span className="text-emerald-700">{product.tillNumber || 'Till Verified'}</span>
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <button
              onClick={handleCopyLink}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-all"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-gray-600" />}
              <span>{copied ? 'Link Copied!' : 'Copy Link'}</span>
            </button>

            <a
              href={productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-[#0B3B24] hover:bg-[#082a1a] text-amber-300 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-all shadow"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open Link</span>
            </a>
          </div>

        </div>

      </div>
    </div>
  );
};
