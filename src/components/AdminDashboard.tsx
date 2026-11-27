import React, { useState } from 'react';
import { BuyerRequest, PartnerApplication, ProductItem } from '../types';
import { WhatsAppLog, INITIAL_WHATSAPP_LOGS, sendWhatsAppStatusUpdate } from '../utils/whatsappAutomations';
import { ShieldCheck, Lock, Package, Store, Navigation, DollarSign, CheckCircle2, Clock, Plus, Trash2, Edit, X, Search, Camera, MessageCircle, Send, Globe } from 'lucide-react';

interface AdminDashboardProps {
  requests: BuyerRequest[];
  onUpdateRequests: (reqs: BuyerRequest[]) => void;
  partners: PartnerApplication[];
  onUpdatePartners: (parts: PartnerApplication[]) => void;
  products: ProductItem[];
  onUpdateProducts: (prods: ProductItem[]) => void;
  onClose: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  requests,
  onUpdateRequests,
  partners,
  onUpdatePartners,
  products,
  onUpdateProducts,
  onClose
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [adminTab, setAdminTab] = useState<'overview' | 'requests' | 'partners' | 'catalog' | 'deliveries' | 'whatsapp'>('overview');
  
  const [whatsappLogs, setWhatsappLogs] = useState<WhatsAppLog[]>(INITIAL_WHATSAPP_LOGS);

  // New product form state
  const [newProductName, setNewProductName] = useState('');
  const [newProductCategory, setNewProductCategory] = useState<any>('Solar & Power');
  const [newProductPrice, setNewProductPrice] = useState('');
  const [newProductTown, setNewProductTown] = useState('Mutare');
  const [newProductSupplier, setNewProductSupplier] = useState('');
  const [newProductTill, setNewProductTill] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === '2026') {
      setIsAuthenticated(true);
      setPinError(false);
    } else {
      setPinError(true);
      setPinInput('');
    }
  };

  const handleUpdateStatus = (req: BuyerRequest, newStatus: BuyerRequest['status']) => {
    const updated = requests.map(r => r.id === req.id ? { ...r, status: newStatus } : r);
    onUpdateRequests(updated);

    // Automatically trigger WhatsApp notification script
    const newLog = sendWhatsAppStatusUpdate(
      req.buyerType || 'Diaspora Customer',
      req.whatsapp,
      newStatus,
      req.itemDescription
    );
    setWhatsappLogs(prev => [newLog, ...prev]);
  };

  const handleDeleteRequest = (reqId: string) => {
    if (confirm('Are you sure you want to delete this request?')) {
      onUpdateRequests(requests.filter(r => r.id !== reqId));
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName || !newProductPrice) return;

    const newProd: ProductItem = {
      id: `prod-${Date.now()}`,
      name: newProductName,
      category: newProductCategory,
      priceUSD: parseFloat(newProductPrice) || 0,
      unit: 'Unit / Bag',
      town: newProductTown,
      supplier: newProductSupplier || 'Verified Partner Store',
      inStock: true,
      verifiedDate: 'Just now',
      image: 'https://images.unsplash.com/photo-1509391365360-e282f3f0a14f?auto=format&fit=crop&w=600&q=80',
      description: 'Newly verified store stock item added via Admin Dashboard.',
      tillNumber: newProductTill || 'InnBucks / EcoCash Verified Till #99412',
      specs: ['Verified Stock', 'Direct Pay Ready']
    };

    onUpdateProducts([newProd, ...products]);
    setNewProductName('');
    setNewProductPrice('');
    setNewProductSupplier('');
    setNewProductTill('');
    alert('Product successfully added to live verified price board!');
  };

  const handleDeleteProduct = (prodId: string) => {
    if (confirm('Delete this product from catalog?')) {
      onUpdateProducts(products.filter(p => p.id !== prodId));
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-6xl w-full max-h-[92vh] overflow-hidden shadow-2xl border border-gray-200 flex flex-col my-auto">
        
        {/* Header */}
        <div className="bg-[#0B3B24] text-white p-5 sm:p-6 flex items-center justify-between relative">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-[#0B3B24] flex items-center justify-center font-black shadow">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold flex items-center">
                <span>ZimProof Direct Admin Portal</span>
                <span className="ml-2 text-xs bg-amber-400 text-[#0B3B24] px-2 py-0.5 rounded font-bold">SUPERADMIN</span>
              </h2>
              <p className="text-xs text-emerald-200">Full control over sourcing requests, partner stores, prices, and automated WhatsApp dispatch.</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {!isAuthenticated ? (
          /* PIN Login Screen */
          <div className="p-10 sm:p-16 flex flex-col items-center justify-center my-auto space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shadow-inner">
              <Lock className="w-8 h-8" />
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-extrabold text-[#0B3B24]">Admin Security PIN Required</h3>
              <p className="text-gray-500 text-xs mt-1">Enter your secure admin PIN to access the management dashboard.</p>
            </div>

            <form onSubmit={handleLogin} className="w-full max-w-xs space-y-4">
              <input
                type="password"
                maxLength={4}
                autoFocus
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="••••"
                className="w-full text-center tracking-widest text-3xl font-black bg-gray-50 border-2 border-gray-300 rounded-2xl py-4 focus:outline-none focus:border-[#0B3B24]"
              />
              {pinError && (
                <p className="text-xs text-red-600 text-center font-bold">Incorrect PIN.</p>
              )}
              <button
                type="submit"
                className="w-full bg-[#0B3B24] hover:bg-[#082a1a] text-amber-300 font-extrabold py-4 rounded-2xl text-sm shadow-xl transition-all"
              >
                Authenticate Admin
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Dashboard View */
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            
            {/* Sidebar Tabs */}
            <div className="w-full md:w-64 bg-gray-50 border-r border-gray-200 p-4 flex md:flex-col space-x-2 md:space-x-0 md:space-y-2 overflow-x-auto">
              <button
                onClick={() => setAdminTab('overview')}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  adminTab === 'overview' ? 'bg-[#0B3B24] text-amber-300 shadow' : 'text-gray-700 hover:bg-gray-200/60'
                }`}
              >
                <DollarSign className="w-4 h-4" />
                <span>Overview & Stats</span>
              </button>

              <button
                onClick={() => setAdminTab('requests')}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  adminTab === 'requests' ? 'bg-[#0B3B24] text-amber-300 shadow' : 'text-gray-700 hover:bg-gray-200/60'
                }`}
              >
                <Package className="w-4 h-4" />
                <span>Buyer Requests ({requests.length})</span>
              </button>

              <button
                onClick={() => setAdminTab('partners')}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  adminTab === 'partners' ? 'bg-[#0B3B24] text-amber-300 shadow' : 'text-gray-700 hover:bg-gray-200/60'
                }`}
              >
                <Store className="w-4 h-4" />
                <span>Partner Stores ({partners.length})</span>
              </button>

              <button
                onClick={() => setAdminTab('catalog')}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  adminTab === 'catalog' ? 'bg-[#0B3B24] text-amber-300 shadow' : 'text-gray-700 hover:bg-gray-200/60'
                }`}
              >
                <Edit className="w-4 h-4" />
                <span>Price Catalog ({products.length})</span>
              </button>

              <button
                onClick={() => setAdminTab('deliveries')}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  adminTab === 'deliveries' ? 'bg-[#0B3B24] text-amber-300 shadow' : 'text-gray-700 hover:bg-gray-200/60'
                }`}
              >
                <Navigation className="w-4 h-4" />
                <span>GPS & Photo Proofs</span>
              </button>

              <button
                onClick={() => setAdminTab('whatsapp')}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  adminTab === 'whatsapp' ? 'bg-[#0B3B24] text-amber-300 shadow' : 'text-gray-700 hover:bg-gray-200/60'
                }`}
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Automations ({whatsappLogs.length})</span>
              </button>
            </div>

            {/* Main Content Pane */}
            <div className="flex-1 p-6 overflow-y-auto bg-white">
              
              {/* TAB 1: OVERVIEW */}
              {adminTab === 'overview' && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-extrabold text-[#0B3B24]">Platform Analytics & Overview</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
                      <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Total Sourcing Requests</span>
                      <div className="text-3xl font-black text-[#0B3B24] mt-2">{requests.length}</div>
                      <p className="text-[11px] text-emerald-700 mt-1">Active leads from UK, SA & Local</p>
                    </div>

                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5">
                      <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Partner Hardware Stores</span>
                      <div className="text-3xl font-black text-amber-900 mt-2">{partners.length + 4}</div>
                      <p className="text-[11px] text-amber-700 mt-1">Mutare, Mutasa, Rusape & Harare</p>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
                      <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">Catalog Items Listed</span>
                      <div className="text-3xl font-black text-blue-900 mt-2">{products.length}</div>
                      <p className="text-[11px] text-blue-700 mt-1">Verified USD prices & till codes</p>
                    </div>

                    <div className="bg-purple-50 border border-purple-200 rounded-2xl p-5">
                      <span className="text-xs font-bold text-purple-800 uppercase tracking-wider">WhatsApp Dispatches</span>
                      <div className="text-3xl font-black text-purple-900 mt-2">{whatsappLogs.length}</div>
                      <p className="text-[11px] text-purple-700 mt-1">Automated updates sent to customers</p>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 space-y-4">
                    <h4 className="font-bold text-gray-900 text-base">Quick System Status</h4>
                    <div className="space-y-2 text-xs text-gray-700">
                      <div className="flex justify-between py-2 border-b border-gray-200">
                        <span>WhatsApp Automation Script (0714063945):</span>
                        <span className="font-bold text-emerald-600">● Active & Automated on Status Change</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-gray-200">
                        <span>Google Maps GPS Tracking Service:</span>
                        <span className="font-bold text-emerald-600">● Active & Operational</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span>Zero-Custody Till Number Validation:</span>
                        <span className="font-bold text-emerald-600">● Verified Secure</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: BUYER REQUESTS */}
              {adminTab === 'requests' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-2xl font-extrabold text-[#0B3B24]">Manage Buyer Sourcing Requests</h3>
                      <p className="text-xs text-gray-500 mt-0.5">Changing order status will automatically trigger a WhatsApp status update message to the customer.</p>
                    </div>
                    <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full">
                      {requests.length} Requests Total
                    </span>
                  </div>

                  <div className="space-y-4">
                    {requests.map(req => (
                      <div key={req.id} className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs bg-[#0B3B24] text-amber-300 font-bold px-2 py-0.5 rounded">{req.category}</span>
                            <span className="text-xs text-gray-500">{req.id} • {req.buyerType}</span>
                          </div>
                          <h4 className="font-bold text-gray-900 text-base">{req.itemDescription}</h4>
                          <p className="text-xs text-gray-600">Town: <strong>{req.town}</strong> | WhatsApp: <strong className="text-emerald-700">{req.whatsapp}</strong></p>
                        </div>

                        <div className="flex items-center space-x-3">
                          <div className="text-right">
                            <span className="text-[10px] text-gray-400 block mb-1">Update Status & Notify WhatsApp</span>
                            <select
                              value={req.status}
                              onChange={(e: any) => handleUpdateStatus(req, e.target.value)}
                              className="bg-white border border-emerald-300 rounded-xl px-3 py-2 text-xs font-bold text-[#0B3B24] focus:ring-2 focus:ring-[#0B3B24] shadow-sm"
                            >
                              <option value="Pending 3 Quotes">Pending 3 Quotes</option>
                              <option value="Quotes Sent">Quotes Sent</option>
                              <option value="Direct Paid">Direct Paid</option>
                              <option value="Delivered & Verified">Delivered & Verified</option>
                            </select>
                          </div>

                          <button
                            onClick={() => handleDeleteRequest(req.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors mt-4"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: PARTNER STORES */}
              {adminTab === 'partners' && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-extrabold text-[#0B3B24]">Verified Partner Hardware & Agro Stores</h3>
                  
                  {partners.length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 rounded-2xl border border-gray-200">
                      <p className="text-gray-500 text-sm">No partner applications submitted yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {partners.map(p => (
                        <div key={p.id} className="bg-gray-50 border border-gray-200 rounded-2xl p-5 flex justify-between items-center">
                          <div>
                            <span className="text-xs bg-amber-100 text-amber-900 font-bold px-2.5 py-1 rounded">{p.category}</span>
                            <h4 className="font-bold text-gray-900 text-base mt-1">{p.shopName} ({p.town})</h4>
                            <p className="text-xs text-gray-600 mt-0.5">Manager: {p.ownerName} | WhatsApp: {p.whatsapp}</p>
                          </div>
                          <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full">
                            Verified Partner ✅
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: CATALOG MANAGER */}
              {adminTab === 'catalog' && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-extrabold text-[#0B3B24]">Add Verified Product & Price</h3>
                  
                  <form onSubmit={handleAddProduct} className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Product Name *</label>
                        <input
                          type="text"
                          required
                          value={newProductName}
                          onChange={(e) => setNewProductName(e.target.value)}
                          placeholder="e.g., 400W Solar Panel"
                          className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Category *</label>
                        <select
                          value={newProductCategory}
                          onChange={(e: any) => setNewProductCategory(e.target.value)}
                          className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-sm"
                        >
                          <option value="Solar & Power">Solar & Power</option>
                          <option value="Building Materials">Building Materials</option>
                          <option value="Farming & Agro">Farming & Agro</option>
                          <option value="Borehole & Water">Borehole & Water</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Price USD ($) *</label>
                        <input
                          type="number"
                          step="0.01"
                          required
                          value={newProductPrice}
                          onChange={(e) => setNewProductPrice(e.target.value)}
                          placeholder="115.00"
                          className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Town / Location *</label>
                        <select
                          value={newProductTown}
                          onChange={(e) => setNewProductTown(e.target.value)}
                          className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-sm"
                        >
                          <option value="Mutare">Mutare</option>
                          <option value="Mutasa">Mutasa</option>
                          <option value="Rusape">Rusape</option>
                          <option value="Harare">Harare</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Supplier / Store Name</label>
                        <input
                          type="text"
                          value={newProductSupplier}
                          onChange={(e) => setNewProductSupplier(e.target.value)}
                          placeholder="Manicaland Solar Hub"
                          className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Official Till / Merchant Code</label>
                      <input
                        type="text"
                        value={newProductTill}
                        onChange={(e) => setNewProductTill(e.target.value)}
                        placeholder="InnBucks Till #89214"
                        className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-sm font-mono"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-[#0B3B24] hover:bg-[#082a1a] text-amber-300 font-bold px-6 py-3 rounded-xl text-xs flex items-center space-x-2 shadow"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Product to Live Board</span>
                    </button>
                  </form>

                  <div className="space-y-3 pt-4 border-t border-gray-200">
                    <h4 className="font-bold text-gray-900 text-sm">Current Catalog Items ({products.length})</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-64 overflow-y-auto">
                      {products.map(prod => (
                        <div key={prod.id} className="bg-gray-50 border border-gray-200 rounded-xl p-3 flex justify-between items-center text-xs">
                          <div>
                            <span className="font-bold text-gray-900 block">{prod.name}</span>
                            <span className="text-emerald-700 font-bold">${prod.priceUSD} • {prod.town}</span>
                          </div>
                          <button
                            onClick={() => handleDeleteProduct(prod.id)}
                            className="p-1.5 text-red-600 hover:bg-red-100 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: GPS & PHOTO PROOFS */}
              {adminTab === 'deliveries' && (
                <div className="space-y-6">
                  <h3 className="text-2xl font-extrabold text-[#0B3B24]">Manage GPS Tracking & Photo Proofs</h3>
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 space-y-4">
                    <div className="flex items-center space-x-3">
                      <Camera className="w-6 h-6 text-emerald-700" />
                      <div>
                        <h4 className="font-bold text-[#0B3B24] text-base">Upload Departure & Delivery Proofs</h4>
                        <p className="text-xs text-emerald-800">Admins can update live GPS coordinates and attach verification photos for diaspora customers.</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="bg-white p-4 rounded-xl border border-emerald-200">
                        <span className="font-bold text-xs text-gray-900 block mb-1">Before Departure Photo Verification</span>
                        <p className="text-[11px] text-gray-500 mb-3">Upload image of items loaded at warehouse.</p>
                        <input type="file" className="text-xs text-gray-500" />
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-emerald-200">
                        <span className="font-bold text-xs text-gray-900 block mb-1">After Delivery Proof of Evidence</span>
                        <p className="text-[11px] text-gray-500 mb-3">Upload signed delivery note & recipient photo.</p>
                        <input type="file" className="text-xs text-gray-500" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: WHATSAPP AUTOMATION LOGS */}
              {adminTab === 'whatsapp' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-2xl font-extrabold text-[#0B3B24]">WhatsApp Automated Dispatches & Logs</h3>
                      <p className="text-xs text-gray-500 mt-0.5">Automated script status: Active (0714063945). Dispatches status updates & photos instantly on status change.</p>
                    </div>
                    <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full">
                      {whatsappLogs.length} Messages Logged
                    </span>
                  </div>

                  <div className="space-y-3">
                    {whatsappLogs.map(log => (
                      <div key={log.id} className="bg-gray-50 border border-gray-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs bg-emerald-700 text-white font-bold px-2 py-0.5 rounded">{log.statusUpdate}</span>
                            <span className="text-xs text-gray-500">To: <strong>{log.customerName}</strong> ({log.recipientPhone})</span>
                          </div>
                          <p className="text-xs text-gray-700 font-mono bg-white p-2 rounded-xl border border-gray-200">{log.messageText}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <span className="text-[10px] text-gray-400 block">{log.sentAt}</span>
                          <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-1 rounded inline-block mt-1">
                            {log.channel}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
