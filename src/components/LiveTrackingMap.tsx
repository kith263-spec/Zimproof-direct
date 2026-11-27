import React, { useState, useEffect } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';
import { MapPin, Truck, CheckCircle2, Camera, ShieldCheck, Clock, DollarSign, ArrowRight, User, Phone, Navigation } from 'lucide-react';

interface DeliveryOrder {
  id: string;
  item: string;
  quantity: string;
  supplier: string;
  origin: { name: string; lat: number; lng: number };
  destination: { name: string; lat: number; lng: number };
  buyerName: string;
  buyerLocation: string;
  status: 'In Transit' | 'Departed Warehouse' | 'Delivered & Verified' | 'Preparing';
  progressPercent: number;
  currentLocationName: string;
  currentLat: number;
  currentLng: number;
  eta: string;
  departurePhoto: string;
  departureTime: string;
  deliveryPhoto?: string;
  deliveryTime?: string;
  tillPaid: string;
}

const MOCK_DELIVERIES: DeliveryOrder[] = [
  {
    id: 'ZPR-8821',
    item: '550W Monocrystalline Solar Panels x4 & 5kVA Inverter',
    quantity: '1 Solar Power Kit',
    supplier: 'Manicaland Solar & Hardware Direct',
    origin: { name: 'Mutare Hardware Hub, Herbert Chitepo St', lat: -18.9728, lng: 32.6709 },
    destination: { name: 'Mutasa Homestead (Hauna Valley)', lat: -18.4312, lng: 32.7214 },
    buyerName: 'Tendai Moyo',
    buyerLocation: 'Leeds, UK',
    status: 'In Transit',
    progressPercent: 65,
    currentLocationName: 'Nyanga / Mutasa Checkpoint B (Live GPS)',
    currentLat: -18.6500,
    currentLng: 32.7000,
    eta: 'Today, 2:45 PM',
    departurePhoto: 'https://images.unsplash.com/photo-1509391365360-e282f3f0a14f?auto=format&fit=crop&w=800&q=80',
    departureTime: 'Today, 10:15 AM',
    tillPaid: 'InnBucks Corporate Till #89214 ($595.00)'
  },
  {
    id: 'ZPR-8822',
    item: 'Portland Composite Cement 32.5N (50 bags)',
    quantity: '50 Bags',
    supplier: 'Mutasa Building Supplies Depot',
    origin: { name: 'Rusape Hardware Center', lat: -18.5292, lng: 32.1264 },
    destination: { name: 'Rusape Rural Build Site', lat: -18.5500, lng: 32.1500 },
    buyerName: 'Chipo Mutasa',
    buyerLocation: 'Johannesburg, SA',
    status: 'Delivered & Verified',
    progressPercent: 100,
    currentLocationName: 'Rusape Homestead Delivery Point',
    currentLat: -18.5500,
    currentLng: 32.1500,
    eta: 'Completed',
    departurePhoto: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80',
    departureTime: 'Yesterday, 08:30 AM',
    deliveryPhoto: 'https://images.unsplash.com/photo-1541888946425-d0fbb18f24e9?auto=format&fit=crop&w=800&q=80',
    deliveryTime: 'Yesterday, 11:40 AM',
    tillPaid: 'EcoCash Merchant *151*2*2* #99201 ($575.00)'
  },
  {
    id: 'ZPR-8823',
    item: 'Compound D Agricultural Fertilizer x20 bags',
    quantity: '20 Bags',
    supplier: 'Rusape Agro-Vet & Feed',
    origin: { name: 'Rusape Agro Depot', lat: -18.5292, lng: 32.1264 },
    destination: { name: 'Makoni Farming Area', lat: -18.4800, lng: 32.2000 },
    buyerName: 'Farai Chikwama',
    buyerLocation: 'Reading, UK',
    status: 'Departed Warehouse',
    progressPercent: 25,
    currentLocationName: 'Rusape Town Exit Gate',
    currentLat: -18.5100,
    currentLng: 32.1350,
    eta: 'Today, 4:15 PM',
    departurePhoto: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=800&q=80',
    departureTime: 'Today, 12:00 PM',
    tillPaid: 'InnBucks Merchant #77120 ($720.00)'
  }
];

export const LiveTrackingMap: React.FC = () => {
  const [selectedOrder, setSelectedOrder] = useState<DeliveryOrder>(MOCK_DELIVERIES[0]);
  const [activeTabPhoto, setActiveTabPhoto] = useState<'departure' | 'delivery'>('departure');
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  // Get Maps API key from env
  const apiKey = (import.meta as any).env.VITE_GOOGLE_MAPS_API_KEY || '';

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  return (
    <div className="py-12 bg-gray-50 text-[#111827] min-h-screen">
      {/* Quota Exceeded Sticky Warning Banner if triggered */}
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-16 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8 pb-6 border-b border-gray-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold bg-emerald-100 text-[#0B3B24] px-3.5 py-1.5 rounded-full mb-2">
              <Navigation className="w-4 h-4 text-emerald-700 animate-pulse" />
              <span>Live GPS & Google Maps Route Tracking</span>
            </div>
            <h2 className="text-3xl font-extrabold text-[#0B3B24]">Diaspora Live Delivery & Proof Dashboard</h2>
            <p className="text-gray-600 text-sm mt-1">
              Track your goods moving from supplier warehouses in Mutare/Harare to your family homestead with GPS coordinates and photo proof.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs bg-emerald-600 text-white font-bold px-3 py-1.5 rounded-xl shadow">
              🟢 Live Agent Satellite Tracking Active
            </span>
          </div>
        </div>

        {/* Order Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {MOCK_DELIVERIES.map(order => (
            <button
              key={order.id}
              onClick={() => setSelectedOrder(order)}
              className={`p-5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                selectedOrder.id === order.id
                  ? 'border-[#0B3B24] bg-[#0B3B24] text-white shadow-lg ring-2 ring-[#0B3B24]/20'
                  : 'border-gray-200 bg-white text-gray-800 hover:bg-gray-100'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${
                  selectedOrder.id === order.id ? 'bg-amber-400 text-[#0B3B24]' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {order.id}
                </span>
                <span className={`text-xs font-bold ${
                  order.status === 'Delivered & Verified' ? 'text-emerald-400' : 'text-amber-300'
                }`}>
                  ● {order.status}
                </span>
              </div>
              <div>
                <h4 className="font-bold text-sm line-clamp-1">{order.item}</h4>
                <p className={`text-xs mt-1 ${selectedOrder.id === order.id ? 'text-emerald-200' : 'text-gray-500'}`}>
                  To: {order.destination.name}
                </p>
              </div>
              <div className={`mt-4 pt-3 border-t text-[11px] flex justify-between items-center ${
                selectedOrder.id === order.id ? 'border-emerald-800 text-emerald-300' : 'border-gray-100 text-gray-500'
              }`}>
                <span>Buyer: {order.buyerName} ({order.buyerLocation})</span>
                <span className="font-bold">ETA: {order.eta}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Main Content Grid: Google Map + Order Tracking Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left: Interactive Google Map */}
          <div className="lg:col-span-7 bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-200 flex flex-col">
            <div className="bg-[#0B3B24] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-amber-400" />
                <span className="font-bold text-sm">Live GPS Map: {selectedOrder.origin.name} ➔ {selectedOrder.destination.name}</span>
              </div>
              <span className="text-xs bg-emerald-900 px-2.5 py-1 rounded text-emerald-200">
                Progress: {selectedOrder.progressPercent}%
              </span>
            </div>

            {/* Map Container */}
            <div className="w-full h-[450px] relative">
              {apiKey ? (
                <APIProvider apiKey={apiKey}>
                  <Map
                    defaultCenter={{ lat: selectedOrder.currentLat, lng: selectedOrder.currentLng }}
                    defaultZoom={10}
                    mapId="DEMO_MAP_ID"
                    style={{ width: '100%', height: '100%' }}
                    internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
                  >
                    {/* Origin Marker */}
                    <AdvancedMarker position={{ lat: selectedOrder.origin.lat, lng: selectedOrder.origin.lng }}>
                      <Pin background="#0B3B24" glyphColor="#D4AF37" borderColor="#FFFFFF" />
                    </AdvancedMarker>

                    {/* Live Vehicle Marker */}
                    <AdvancedMarker position={{ lat: selectedOrder.currentLat, lng: selectedOrder.currentLng }}>
                      <div className="bg-amber-500 text-[#0B3B24] p-2 rounded-full shadow-2xl animate-bounce border-2 border-white">
                        <Truck className="w-5 h-5" />
                      </div>
                    </AdvancedMarker>

                    {/* Destination Marker */}
                    <AdvancedMarker position={{ lat: selectedOrder.destination.lat, lng: selectedOrder.destination.lng }}>
                      <Pin background="#DC2626" glyphColor="#FFFFFF" borderColor="#FFFFFF" />
                    </AdvancedMarker>
                  </Map>
                </APIProvider>
              ) : (
                /* Fallback Simulated Map View if no API key present */
                <div className="w-full h-full bg-gradient-to-br from-emerald-900 via-[#0B3B24] to-gray-900 flex flex-col items-center justify-center text-white p-6 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:20px_20px]"></div>
                  <div className="relative z-10 text-center space-y-4 max-w-md">
                    <div className="w-16 h-16 bg-amber-400/20 border-2 border-amber-400 rounded-full flex items-center justify-center mx-auto text-amber-400 shadow-2xl">
                      <Truck className="w-8 h-8 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-lg text-white">Live Satellite GPS Simulation</h4>
                      <p className="text-xs text-emerald-200 mt-1">
                        Currently tracking shipment from <strong className="text-amber-300">{selectedOrder.origin.name}</strong> to <strong className="text-amber-300">{selectedOrder.destination.name}</strong>.
                      </p>
                    </div>

                    <div className="bg-emerald-950/80 border border-emerald-700/60 rounded-2xl p-4 text-xs space-y-2 text-left">
                      <div className="flex justify-between">
                        <span className="text-emerald-300">Current Position:</span>
                        <span className="font-bold text-white">{selectedOrder.currentLocationName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-300">Coordinates:</span>
                        <span className="font-mono text-amber-300">{selectedOrder.currentLat}, {selectedOrder.currentLng}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-300">Estimated Arrival:</span>
                        <span className="font-bold text-amber-400">{selectedOrder.eta}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Map Footer Bar */}
            <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between text-xs text-gray-600">
              <span className="flex items-center"><MapPin className="w-4 h-4 text-emerald-700 mr-1" /> Origin: {selectedOrder.origin.name}</span>
              <span className="flex items-center font-bold text-[#0B3B24]"><Truck className="w-4 h-4 text-amber-600 mr-1" /> Status: {selectedOrder.status}</span>
              <span className="flex items-center"><MapPin className="w-4 h-4 text-red-600 mr-1" /> Destination: {selectedOrder.destination.name}</span>
            </div>

          </div>

          {/* Right: Order Details & Photo Proof Verification (Before Departure & After Delivery) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Order Summary Card */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-200 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-bold bg-emerald-100 text-[#0B3B24] px-2.5 py-1 rounded">
                    Order ID: {selectedOrder.id}
                  </span>
                  <h3 className="font-extrabold text-gray-900 text-lg mt-2">{selectedOrder.item}</h3>
                </div>
                <span className="text-xs bg-amber-100 text-amber-800 font-bold px-3 py-1 rounded-full">
                  {selectedOrder.status}
                </span>
              </div>

              <div className="bg-gray-50 rounded-2xl p-4 space-y-2.5 text-xs border border-gray-200">
                <div className="flex justify-between">
                  <span className="text-gray-500">Supplier:</span>
                  <span className="font-bold text-gray-900">{selectedOrder.supplier}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Direct Payment:</span>
                  <span className="font-bold text-emerald-700">{selectedOrder.tillPaid}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Diaspora Buyer:</span>
                  <span className="font-bold text-gray-900">{selectedOrder.buyerName} ({selectedOrder.buyerLocation})</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-gray-700">
                  <span>Delivery Progress</span>
                  <span className="text-emerald-700">{selectedOrder.progressPercent}% Completed</span>
                </div>
                <div className="w-full bg-gray-200 h-3 rounded-full overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-amber-400 to-emerald-600 h-full rounded-full transition-all duration-500"
                    style={{ width: `${selectedOrder.progressPercent}%` }}
                  ></div>
                </div>
              </div>

            </div>

            {/* Photo Proof Verification Section (Before Departure & After Delivery) */}
            <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-200 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-gray-200">
                <div className="flex items-center space-x-2">
                  <Camera className="w-5 h-5 text-emerald-700" />
                  <h4 className="font-extrabold text-gray-900 text-base">Mandatory Photo Proofs</h4>
                </div>
                <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl">
                  <button
                    onClick={() => setActiveTabPhoto('departure')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      activeTabPhoto === 'departure' ? 'bg-[#0B3B24] text-amber-300 shadow' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Before Departure
                  </button>
                  <button
                    onClick={() => setActiveTabPhoto('delivery')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      activeTabPhoto === 'delivery' ? 'bg-[#0B3B24] text-amber-300 shadow' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    After Delivery
                  </button>
                </div>
              </div>

              {/* Photo View */}
              {activeTabPhoto === 'departure' ? (
                <div className="space-y-3">
                  <div className="relative h-48 rounded-2xl overflow-hidden border border-gray-200 shadow-inner group">
                    <img
                      src={selectedOrder.departurePhoto}
                      alt="Before Departure Goods Inspection"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm text-white text-[11px] px-2.5 py-1 rounded-lg flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-amber-400" />
                      <span>Loaded & Inspected: {selectedOrder.departureTime}</span>
                    </div>
                  </div>
                  <div className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-200 text-xs text-emerald-900 space-y-1">
                    <div className="font-bold flex items-center">
                      <ShieldCheck className="w-4 h-4 text-emerald-700 mr-1.5" />
                      <span>Before Departure Verification Passed ✅</span>
                    </div>
                    <p className="text-[11px] text-emerald-800">
                      Goods inspected at supplier warehouse, serial numbers logged, and loaded securely onto transport before dispatch. Sent to diaspora WhatsApp.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedOrder.deliveryPhoto ? (
                    <div className="relative h-48 rounded-2xl overflow-hidden border border-gray-200 shadow-inner group">
                      <img
                        src={selectedOrder.deliveryPhoto}
                        alt="After Delivery Final Destination Proof"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm text-white text-[11px] px-2.5 py-1 rounded-lg flex items-center space-x-1">
                        <CheckCircle2 className="w-3 h-3 text-amber-400" />
                        <span>Delivered & Signed: {selectedOrder.deliveryTime}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="h-48 rounded-2xl bg-gray-100 border border-dashed border-gray-300 flex flex-col items-center justify-center p-6 text-center">
                      <Truck className="w-8 h-8 text-gray-400 mb-2 animate-bounce" />
                      <p className="text-xs font-bold text-gray-700">En Route to Destination</p>
                      <p className="text-[11px] text-gray-500 mt-1">Final delivery proof photo will appear here immediately upon arrival and recipient sign-off.</p>
                    </div>
                  )}

                  <div className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-200 text-xs text-emerald-900 space-y-1">
                    <div className="font-bold flex items-center">
                      <ShieldCheck className="w-4 h-4 text-emerald-700 mr-1.5" />
                      <span>After Delivery Proof of Evidence</span>
                    </div>
                    <p className="text-[11px] text-emerald-800">
                      {selectedOrder.deliveryPhoto ? 'Final destination handover confirmed by recipient signature and GPS geotag.' : 'Agent is currently driving towards destination. ETA: ' + selectedOrder.eta}
                    </p>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
