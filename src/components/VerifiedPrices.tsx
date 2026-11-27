import React, { useState } from 'react';
import { MOCK_PRODUCTS } from '../data/mockData';
import { Category, ProductItem } from '../types';
import { QRCodeModal } from './QRCodeModal';
import { Search, MapPin, CheckCircle2, ShieldCheck, DollarSign, Filter, ArrowRight, QrCode } from 'lucide-react';

interface VerifiedPricesProps {
  onSelectProduct: (product: ProductItem) => void;
  onRequestCustom: () => void;
}

export const VerifiedPrices: React.FC<VerifiedPricesProps> = ({ onSelectProduct, onRequestCustom }) => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTown, setSelectedTown] = useState<string>('All');
  const [qrProduct, setQrProduct] = useState<ProductItem | null>(null);

  const categories: Category[] = ['All', 'Solar & Power', 'Building Materials', 'Farming & Agro', 'Borehole & Water'];

  const filteredProducts = MOCK_PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesTown = selectedTown === 'All' || product.town === selectedTown;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.supplier.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.town.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesTown && matchesSearch;
  });

  return (
    <section className="py-12 bg-white text-[#111827] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-gray-200 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold bg-emerald-100 text-[#0B3B24] px-3 py-1 rounded-full mb-2">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Verified Store Stock & Tills</span>
            </div>
            <h2 className="text-3xl font-extrabold text-[#0B3B24]">Live Verified Price & Stock Board</h2>
            <p className="text-gray-600 text-sm mt-1">
              Prices verified in USD today. Pay supplier tills directly with zero middleman markups. Scan QR codes for instant direct payment.
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-xs bg-emerald-50 text-emerald-800 font-semibold px-3 py-1.5 rounded-lg border border-emerald-200">
              🟢 Prices in USD • Updated Today
            </span>
          </div>
        </div>

        {/* Search & Filters Bar */}
        <div className="bg-gray-50 p-4 sm:p-6 rounded-2xl border border-gray-200 mb-8 space-y-4">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Search Input */}
            <div className="md:col-span-8 relative">
              <Search className="absolute left-4 top-1/2 -transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search solar panels, cement, fertilizer, borehole pumps, hardware..."
                className="w-full bg-white border border-gray-300 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3B24] text-gray-900 placeholder-gray-400 shadow-sm"
              />
            </div>

            {/* Town Filter */}
            <div className="md:col-span-4 flex items-center space-x-2">
              <MapPin className="text-emerald-700 w-5 h-5 flex-shrink-0" />
              <select
                value={selectedTown}
                onChange={(e) => setSelectedTown(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3B24] text-gray-900 shadow-sm"
              >
                <option value="All">All Towns & Cities</option>
                <option value="Mutare">Mutare</option>
                <option value="Mutasa">Mutasa (Hauna)</option>
                <option value="Harare">Harare</option>
                <option value="Rusape">Rusape</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            <Filter className="w-4 h-4 text-gray-500 flex-shrink-0 mr-1" />
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-[#0B3B24] text-amber-300 shadow-md'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-200">
            <p className="text-gray-500 text-base mb-2">No items found matching your search.</p>
            <p className="text-xs text-gray-400 mb-6">Need something specific not listed here? Our agents can source it in 2 hours.</p>
            <button
              onClick={onRequestCustom}
              className="bg-[#0B3B24] text-white font-bold px-6 py-2.5 rounded-xl text-xs inline-flex items-center space-x-2"
            >
              <span>Request Custom Sourcing on WhatsApp</span>
              <ArrowRight className="w-4 h-4 text-amber-400" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <div 
                key={product.id}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col group"
              >
                {/* Product Image & Badges */}
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-[#0B3B24]/90 backdrop-blur-sm text-emerald-200 text-[11px] font-bold px-2.5 py-1 rounded-lg">
                    {product.category}
                  </div>
                  <div className="absolute top-3 right-3 bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg flex items-center space-x-1 shadow">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
                    <span>In Stock • Verified</span>
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white text-[11px] px-2.5 py-1 rounded-lg flex items-center space-x-1">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    <span>{product.town} ({product.supplier})</span>
                  </div>
                </div>

                {/* Product Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-start justify-between">
                      <h3 className="font-bold text-gray-900 text-base leading-snug group-hover:text-[#0B3B24] transition-colors">
                        {product.name}
                      </h3>
                      {/* QR Code Button */}
                      <button
                        onClick={() => setQrProduct(product)}
                        className="p-2 bg-emerald-50 hover:bg-emerald-100 text-[#0B3B24] rounded-xl transition-colors ml-2 flex-shrink-0 border border-emerald-200"
                        title="Generate QR Code"
                      >
                        <QrCode className="w-4 h-4 text-emerald-800" />
                      </button>
                    </div>

                    <p className="text-gray-600 text-xs mt-1.5 line-clamp-2">
                      {product.description}
                    </p>

                    {/* Specs / Till Note */}
                    <div className="mt-3 pt-3 border-t border-gray-100 space-y-1.5 text-xs">
                      <div className="text-emerald-800 font-medium flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>
                        {product.tillNumber || 'Corporate Till Verified'}
                      </div>
                      <div className="text-gray-500 text-[11px]">
                        Verified: {product.verifiedDate}
                      </div>
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-gray-400 block">Verified USD Price</span>
                      <div className="flex items-baseline space-x-1">
                        <span className="text-2xl font-black text-[#0B3B24]">${product.priceUSD.toFixed(2)}</span>
                        <span className="text-xs text-gray-500">/ {product.unit}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectProduct(product)}
                      className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-[#0B3B24] font-bold px-4 py-2.5 rounded-xl text-xs shadow-md transform hover:scale-105 transition-all flex items-center space-x-1"
                    >
                      <DollarSign className="w-3.5 h-3.5" />
                      <span>Get Direct-Pay Invoice</span>
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* QR Code Modal */}
      <QRCodeModal
        product={qrProduct}
        onClose={() => setQrProduct(null)}
      />
    </section>
  );
};
