/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { VerifiedPrices } from './components/VerifiedPrices';
import { BuyerRequestForm } from './components/BuyerRequestForm';
import { SocialProofFeed } from './components/SocialProofFeed';
import { PartnerOnboarding } from './components/PartnerOnboarding';
import { TrackerModal } from './components/TrackerModal';
import { LiveTrackingMap } from './components/LiveTrackingMap';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { DirectPayModal } from './components/DirectPayModal';
import { AdminDashboard } from './components/AdminDashboard';
import { INITIAL_REQUESTS, MOCK_PRODUCTS } from './data/mockData';
import { ProductItem, BuyerRequest, PartnerApplication, Category } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [requests, setRequests] = useState<BuyerRequest[]>(INITIAL_REQUESTS);
  const [partners, setPartners] = useState<PartnerApplication[]>([]);
  const [products, setProducts] = useState<ProductItem[]>(MOCK_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  
  const [prefilledItem, setPrefilledItem] = useState<string>('');
  const [prefilledCategory, setPrefilledCategory] = useState<Category>('Solar & Power');

  useEffect(() => {
    (window as any).openAdminModal = () => setAdminOpen(true);
  }, []);

  const handleAddRequest = (newReq: BuyerRequest) => {
    setRequests(prev => [newReq, ...prev]);
  };

  const handleAddPartner = (newPart: PartnerApplication) => {
    setPartners(prev => [newPart, ...prev]);
  };

  const scrollToQuoteForm = (item?: string, category?: Category) => {
    if (item) setPrefilledItem(item);
    if (category) setPrefilledCategory(category);
    setActiveTab('home');
    setTimeout(() => {
      const el = document.getElementById('quote-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-[#111827] flex flex-col selection:bg-amber-400 selection:text-[#0B3B24]">
      
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onRequestClick={() => scrollToQuoteForm()}
      />

      {/* Main Content Area based on Active Tab */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            <Hero
              onRequestClick={() => scrollToQuoteForm()}
              onBrowsePrices={() => setActiveTab('prices')}
              onPartnerClick={() => setActiveTab('partner')}
            />
            <HowItWorks onRequestClick={() => scrollToQuoteForm()} />
            <div className="py-12 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-4">
                <span className="text-xs font-bold uppercase tracking-widest bg-emerald-100 text-[#0B3B24] px-3 py-1 rounded-full">
                  Instant Catalog Preview
                </span>
                <h2 className="text-3xl font-extrabold text-[#0B3B24] mt-2">Verified Popular Items in Zimbabwe</h2>
              </div>
              <VerifiedPrices
                onSelectProduct={(prod) => setSelectedProduct(prod)}
                onRequestCustom={() => scrollToQuoteForm()}
              />
            </div>
            <SocialProofFeed />
            <BuyerRequestForm
              onAddRequest={handleAddRequest}
              prefilledItem={prefilledItem}
              prefilledCategory={prefilledCategory}
            />
            <FAQ />
          </>
        )}

        {activeTab === 'prices' && (
          <VerifiedPrices
            onSelectProduct={(prod) => setSelectedProduct(prod)}
            onRequestCustom={() => scrollToQuoteForm()}
          />
        )}

        {activeTab === 'tracking' && (
          <LiveTrackingMap />
        )}

        {activeTab === 'tracker' && (
          <TrackerModal
            requests={requests}
            onRequestClick={() => scrollToQuoteForm()}
          />
        )}

        {activeTab === 'partner' && (
          <PartnerOnboarding onAddPartner={handleAddPartner} />
        )}

        {activeTab === 'faq' && (
          <FAQ />
        )}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Direct-Pay Modal */}
      <DirectPayModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Admin Dashboard Modal (PIN: 2026) */}
      {adminOpen && (
        <AdminDashboard
          requests={requests}
          onUpdateRequests={setRequests}
          partners={partners}
          onUpdatePartners={setPartners}
          products={products}
          onUpdateProducts={setProducts}
          onClose={() => setAdminOpen(false)}
        />
      )}

    </div>
  );
}
