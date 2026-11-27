import React, { useState } from 'react';
import { BuyerRequest } from '../types';
import { ClipboardList, Search, MapPin, CheckCircle2, Clock, MessageCircle } from 'lucide-react';

interface TrackerModalProps {
  requests: BuyerRequest[];
  onRequestClick: () => void;
}

export const TrackerModal: React.FC<TrackerModalProps> = ({ requests, onRequestClick }) => {
  const [filterTown, setFilterTown] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = requests.filter(req => {
    const matchesTown = filterTown === 'All' || req.town === filterTown;
    const matchesSearch = req.itemDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          req.town.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTown && matchesSearch;
  });

  return (
    <section className="py-12 bg-white text-[#111827] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-6 border-b border-gray-200 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold bg-emerald-100 text-[#0B3B24] px-3 py-1 rounded-full mb-2">
              <ClipboardList className="w-4 h-4 text-emerald-700" />
              <span>Transparent Public & Private Tracker</span>
            </div>
            <h2 className="text-3xl font-extrabold text-[#0B3B24]">Live Sourcing & Delivery Tracker</h2>
            <p className="text-gray-600 text-sm mt-1">
              Real-time progress of diaspora and local sourcing requests across Mutare, Mutasa, Rusape and Harare.
            </p>
          </div>

          <button
            onClick={onRequestClick}
            className="bg-[#0B3B24] hover:bg-[#082a1a] text-amber-300 font-bold px-5 py-3 rounded-xl text-xs shadow"
          >
            + Submit New Request
          </button>
        </div>

        {/* Filter bar */}
        <div className="bg-gray-50 p-4 sm:p-6 rounded-2xl border border-gray-200 mb-8 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-8 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by item description or town..."
              className="w-full bg-white border border-gray-300 rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3B24]"
            />
          </div>

          <div className="md:col-span-4 flex items-center space-x-2">
            <MapPin className="text-emerald-700 w-5 h-5" />
            <select
              value={filterTown}
              onChange={(e) => setFilterTown(e.target.value)}
              className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B3B24]"
            >
              <option value="All">All Towns</option>
              <option value="Mutare">Mutare</option>
              <option value="Mutasa">Mutasa</option>
              <option value="Rusape">Rusape</option>
              <option value="Harare">Harare</option>
            </select>
          </div>
        </div>

        {/* Requests List */}
        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-200">
              <p className="text-gray-500 text-sm">No requests found matching your filter.</p>
            </div>
          ) : (
            filtered.map(req => (
              <div
                key={req.id}
                className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-xs bg-emerald-100 text-[#0B3B24] font-bold px-2.5 py-1 rounded-lg">
                      {req.category}
                    </span>
                    <span className="text-xs text-gray-400">ID: {req.id}</span>
                    <span className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded font-medium">
                      {req.buyerType}
                    </span>
                  </div>

                  <h3 className="font-bold text-gray-900 text-base">{req.itemDescription}</h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600">
                    <span className="flex items-center">
                      <MapPin className="w-3.5 h-3.5 text-emerald-700 mr-1" />
                      Destination: <strong className="text-gray-900 ml-1">{req.town}</strong>
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-3.5 h-3.5 text-emerald-700 mr-1" />
                      Submitted: <strong className="text-gray-900 ml-1">{req.createdAt}</strong>
                    </span>
                    <span className="flex items-center">
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-700 mr-1" />
                      WhatsApp: <strong className="text-gray-900 ml-1">{req.whatsapp.replace(/\d(?=\d{4})/g, "*")}</strong>
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 self-end md:self-center">
                  <div className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center space-x-1.5 ${
                    req.status === 'Delivered & Verified' ? 'bg-emerald-100 text-emerald-800' :
                    req.status === 'Direct Paid' ? 'bg-amber-100 text-amber-800' :
                    req.status === 'Quotes Sent' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{req.status}</span>
                  </div>
                </div>

              </div>
            ))
          )}
        </div>

      </div>
    </section>
  );
};
