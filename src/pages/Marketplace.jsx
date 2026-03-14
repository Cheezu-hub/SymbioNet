import React, { useEffect, useState } from 'react';
import { Search, Filter, X, ChevronDown, SlidersHorizontal, Package } from 'lucide-react';
import WasteCard from '../components/WasteCard';

const mockWastes = [
  { _id: '1', wasteType: 'Fly Ash', quantity: '500 Tons/Month', location: 'Nagpur, Maharashtra', description: 'High-quality fly ash from coal combustion, suitable for cement production and road construction. Low carbon content.', industryId: { name: 'NTPC Power Station', type: 'Energy' } },
  { _id: '2', wasteType: 'Steel Scrap', quantity: '200 Tons', location: 'Pune, Maharashtra', description: 'Clean, sorted steel scrap from automotive manufacturing. Ready for direct melting. No contaminants.', industryId: { name: 'Tata Auto Components', type: 'Automotive' } },
  { _id: '3', wasteType: 'Wood Chips', quantity: '80 Tons/Week', location: 'Nashik, Maharashtra', description: 'Untreated pine and teak wood chips from furniture production. Suitable for biomass energy or particleboard.', industryId: { name: 'Nilkamal Furniture', type: 'Manufacturing' } },
  { _id: '4', wasteType: 'Plastic Waste', quantity: '30 Tons/Month', location: 'Mumbai, Maharashtra', description: 'Sorted HDPE and PP plastic waste from packaging operations. Baled and ready for recycling.', industryId: { name: 'HUL Packaging Unit', type: 'FMCG' } },
  { _id: '5', wasteType: 'Chemical Byproduct', quantity: '15 KL/Month', location: 'Raigad, Maharashtra', description: 'Dilute sulphuric acid byproduct. Can be neutralized or reused in fertilizer/battery manufacturing.', industryId: { name: 'Reliance Chemicals', type: 'Chemical' } },
  { _id: '6', wasteType: 'Organic Waste', quantity: '120 Tons/Week', location: 'Aurangabad, Maharashtra', description: 'Food processing organic waste — peels, pulp, bagasse. High moisture content, ideal for biogas plants.', industryId: { name: 'PepsiCo Food Factory', type: 'Food Processing' } },
  { _id: '7', wasteType: 'Fly Ash', quantity: '300 Tons/Month', location: 'Chandrapur, Maharashtra', description: 'Low-lime fly ash from bituminous coal. Meets IS 3812 standards. Ideal for geopolymer applications.', industryId: { name: 'MAHAGENCO Plant', type: 'Energy' } },
  { _id: '8', wasteType: 'Steel Scrap', quantity: '50 Tons', location: 'Kolhapur, Maharashtra', description: 'Mild steel scrap from structural fabrication. Mixed grades, available for immediate collection.', industryId: { name: 'Kirloskar Industries', type: 'Manufacturing' } },
  { _id: '9', wasteType: 'Wood Chips', quantity: '200 Tons/Month', location: 'Solapur, Maharashtra', description: 'Sawdust and wood chips from cotton gin operations. Excellent calorific value for boiler fuel.', industryId: { name: 'Laxmi Cotton Mills', type: 'Textile' } },
];

const wasteTypes = ['All Types', 'Fly Ash', 'Steel Scrap', 'Wood Chips', 'Plastic Waste', 'Chemical Byproduct', 'Organic Waste'];
const industryTypes = ['All Industries', 'Energy', 'Manufacturing', 'Automotive', 'Chemical', 'Food Processing', 'Textile', 'FMCG'];

const Marketplace = ({ auth }) => {
  const [wastes, setWastes] = useState(mockWastes);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [industryFilter, setIndustryFilter] = useState('All Industries');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = wastes.filter(w => {
    const matchSearch = w.wasteType.toLowerCase().includes(search.toLowerCase()) ||
      w.industryId.name.toLowerCase().includes(search.toLowerCase()) ||
      w.location.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'All Types' || w.wasteType === typeFilter;
    const matchIndustry = industryFilter === 'All Industries' || w.industryId.type === industryFilter;
    return matchSearch && matchType && matchIndustry;
  });

  const hasFilters = typeFilter !== 'All Types' || industryFilter !== 'All Industries' || search;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-1">Industrial Symbiosis</p>
        <h1 className="text-3xl font-bold text-secondary font-heading">Resource Marketplace</h1>
        <p className="text-textSec mt-2">Discover available waste materials from industries across India. Connect, collaborate, and reuse.</p>
      </div>

      {/* Search & Filters */}
      <div className="card p-4 mb-8">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by material, industry, or location..."
              className="input pl-10"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-textSec" onClick={() => setSearch('')}>
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Waste Type */}
          <div className="relative">
            <select
              className="input appearance-none pr-8 md:w-44 cursor-pointer"
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value)}
            >
              {wasteTypes.map(t => <option key={t}>{t}</option>)}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>

          {/* Industry Type */}
          <div className="relative">
            <select
              className="input appearance-none pr-8 md:w-44 cursor-pointer"
              value={industryFilter}
              onChange={e => setIndustryFilter(e.target.value)}
            >
              {industryTypes.map(t => <option key={t}>{t}</option>)}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>

          {hasFilters && (
            <button
              className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-600 px-3 py-2 hover:bg-red-50 rounded-lg transition-colors font-medium whitespace-nowrap"
              onClick={() => { setSearch(''); setTypeFilter('All Types'); setIndustryFilter('All Industries'); }}
            >
              <X className="w-3.5 h-3.5" /> Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Results Info */}
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-textSec">
          Showing <span className="font-semibold text-secondary">{filtered.length}</span> listings
          {hasFilters && <span className="text-primary"> (filtered)</span>}
        </p>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-textSec">Sort: Latest First</span>
        </div>
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(waste => <WasteCard key={waste._id} waste={waste} />)}
        </div>
      ) : (
        <div className="card py-20 text-center">
          <Package className="w-12 h-12 text-gray-200 mx-auto mb-4" />
          <h3 className="font-bold text-secondary mb-2">No listings found</h3>
          <p className="text-textSec text-sm">Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
};

export default Marketplace;
