import React from 'react';
import { MapPin, Package, ArrowRight, Building2, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const typeColors = {
  'Fly Ash': 'bg-slate-100 text-slate-700',
  'Steel Scrap': 'bg-blue-50 text-blue-700',
  'Wood Chips': 'bg-amber-50 text-amber-700',
  'Plastic Waste': 'bg-purple-50 text-purple-700',
  'Chemical Byproduct': 'bg-red-50 text-red-600',
  'Organic Waste': 'bg-green-50 text-green-700',
};

const WasteCard = ({ waste }) => {
  const badgeClass = typeColors[waste.wasteType] || 'bg-primary/10 text-primary';

  return (
    <div className="card p-5 flex flex-col h-full group">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <span className={`badge ${badgeClass} font-semibold`}>{waste.wasteType}</span>
        <span className="text-xs text-textSec bg-gray-50 border border-gray-100 px-2 py-0.5 rounded font-medium">
          {waste.industryId?.type}
        </span>
      </div>

      {/* Industry Name */}
      <h3 className="text-base font-bold text-secondary mb-3 leading-snug">
        {waste.industryId?.name}
      </h3>

      {/* Details */}
      <div className="space-y-2 flex-1 mb-4">
        <div className="flex items-center gap-2 text-sm text-textSec">
          <Package className="w-3.5 h-3.5 text-primary/60 shrink-0" />
          <span>Qty: <span className="font-semibold text-secondary">{waste.quantity}</span></span>
        </div>
        <div className="flex items-center gap-2 text-sm text-textSec">
          <MapPin className="w-3.5 h-3.5 text-primary/60 shrink-0" />
          <span>{waste.location}</span>
        </div>
        <p className="text-xs text-textSec mt-2 leading-relaxed line-clamp-2 pt-1">
          {waste.description}
        </p>
      </div>

      {/* Actions */}
      <div className="pt-4 border-t border-gray-50 flex gap-2">
        <button className="flex-1 btn-primary text-xs py-2 px-3">View Details</button>
        <Link
          to="/matches"
          className="flex-1 btn-outline text-xs py-2 px-3 gap-1"
        >
          Find Matches <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
};

export default WasteCard;
