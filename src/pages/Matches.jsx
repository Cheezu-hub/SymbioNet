import React, { useState } from 'react';
import { MapPin, ArrowRight, Clock, Users, Phone, Mail, Star, Filter, ChevronDown } from 'lucide-react';

const mockMatches = [
  {
    id: 1, material: 'Fly Ash', quantity: '500 Tons/Month',
    wasteSource: 'NTPC Power Station', sourceType: 'Energy',
    potentialIndustry: 'Ultratech Cement Ltd.', industryType: 'Construction',
    location: 'Nagpur → Chandrapur', distance: '82 km',
    status: 'New Match', date: '2 hours ago',
    matchScore: 96, phone: '+91 98765 43210', email: 'procurement@ultratech.com',
    desc: 'Requires Class F fly ash for blended cement production. Monthly requirement: 400–600T.'
  },
  {
    id: 2, material: 'Steel Scrap', quantity: '200 Tons',
    wasteSource: 'Tata Auto Components', sourceType: 'Automotive',
    potentialIndustry: 'Steel Recyclers Pvt. Ltd.', industryType: 'Recycling',
    location: 'Pune → Ranjangaon', distance: '52 km',
    status: 'Contacted', date: '1 day ago',
    matchScore: 88, phone: '+91 87654 32109', email: 'ops@steelrecyclers.in',
    desc: 'Looking for MS scrap for induction furnace. Can absorb 150–250T monthly. Willing to pick up.'
  },
  {
    id: 3, material: 'Wood Chips', quantity: '80 Tons/Week',
    wasteSource: 'Nilkamal Furniture', sourceType: 'Manufacturing',
    potentialIndustry: 'BioEnergy Corp India', industryType: 'Energy',
    location: 'Nashik → Igatpuri', distance: '35 km',
    status: 'Pending', date: '3 days ago',
    matchScore: 79, phone: '+91 76543 21098', email: 'supply@bioenergy.co.in',
    desc: 'Requires wood biomass for 2MW plant. Untreated chips preferred, CV > 3500 kcal/kg.'
  },
  {
    id: 4, material: 'Organic Waste', quantity: '120 Tons/Week',
    wasteSource: 'PepsiCo Food Factory', sourceType: 'Food Processing',
    potentialIndustry: 'GreenGas Biotech', industryType: 'Energy',
    location: 'Aurangabad → Waluj', distance: '12 km',
    status: 'New Match', date: '5 hours ago',
    matchScore: 91, phone: '+91 65432 10987', email: 'intake@greengasbiotech.com',
    desc: 'Biogas plant accepting food processing waste. High organic content preferred. Very close proximity — ideal match.'
  },
];

const statusConfig = {
  'New Match': { bg: 'bg-accent/10 text-accent border-accent/20', dot: 'bg-accent' },
  'Contacted': { bg: 'bg-primary/10 text-primary border-primary/20', dot: 'bg-primary' },
  'Pending': { bg: 'bg-amber-50 text-amber-600 border-amber-100', dot: 'bg-amber-400' },
};

const MatchCard = ({ match }) => {
  const [expanded, setExpanded] = useState(false);
  const sc = statusConfig[match.status];

  return (
    <div className="card p-6 hover:shadow-md transition-all duration-200">
      <div className="flex flex-col md:flex-row gap-5">
        {/* Main Info */}
        <div className="flex-1">
          {/* Status & Meta */}
          <div className="flex items-center gap-3 mb-3">
            <span className={`badge border ${sc.bg} font-semibold flex items-center gap-1.5`}>
              <span className={`w-1.5 h-1.5 rounded-full ${sc.dot}`} />
              {match.status}
            </span>
            <span className="text-xs text-gray-400 flex items-center gap-1">
              <Clock className="w-3 h-3" /> {match.date}
            </span>
            <span className="text-xs font-semibold text-accent ml-auto hidden md:flex items-center gap-1">
              <Star className="w-3 h-3 fill-accent" /> {match.matchScore}% match
            </span>
          </div>

          <h3 className="text-lg font-bold text-secondary mb-3 font-heading">
            {match.material} <span className="text-textSec font-normal text-base">Opportunity</span>
          </h3>

          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm">
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-primary/40 rounded-full mt-2 shrink-0" />
              <div>
                <span className="text-xs text-gray-400 block">Waste Source</span>
                <span className="font-semibold text-secondary">{match.wasteSource}</span>
                <span className="text-xs text-textSec ml-1.5">({match.sourceType})</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-accent/40 rounded-full mt-2 shrink-0" />
              <div>
                <span className="text-xs text-gray-400 block">Potential Partner</span>
                <span className="font-semibold text-secondary">{match.potentialIndustry}</span>
                <span className="text-xs text-textSec ml-1.5">({match.industryType})</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-textSec">
              <MapPin className="w-3.5 h-3.5 text-primary/60 shrink-0" />
              <span>{match.location} <span className="font-medium text-secondary">· {match.distance}</span></span>
            </div>
            <div className="flex items-center gap-2 text-textSec">
              <span className="text-xs">📦</span>
              <span>Qty: <span className="font-medium text-secondary">{match.quantity}</span></span>
            </div>
          </div>

          {expanded && (
            <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-100 text-sm text-textSec leading-relaxed anim-fade-in">
              <p className="font-semibold text-secondary text-xs uppercase tracking-wide mb-1">Partner Requirements</p>
              {match.desc}
            </div>
          )}

          <button
            className="mt-3 text-xs text-primary hover:underline font-medium flex items-center gap-1"
            onClick={() => setExpanded(!expanded)}
          >
            <ChevronDown className={`w-3 h-3 transition-transform ${expanded ? 'rotate-180' : ''}`} />
            {expanded ? 'Hide Details' : 'View Requirements'}
          </button>
        </div>

        {/* Actions */}
        <div className="flex md:flex-col gap-2 md:w-44 shrink-0">
          <span className="text-xs font-semibold text-accent md:hidden flex items-center gap-1 ml-auto">
            <Star className="w-3 h-3 fill-accent" /> {match.matchScore}% match
          </span>
          <a href={`tel:${match.phone}`} className="flex-1 md:flex-none btn-accent text-sm py-2.5 gap-1.5">
            <Phone className="w-3.5 h-3.5" /> Contact
          </a>
          <a href={`mailto:${match.email}`} className="flex-1 md:flex-none btn-outline text-sm py-2.5 gap-1.5">
            <Mail className="w-3.5 h-3.5" /> Email
          </a>
        </div>
      </div>
    </div>
  );
};

const Matches = () => {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'New Match', 'Contacted', 'Pending'];

  const filtered = filter === 'All' ? mockMatches : mockMatches.filter(m => m.status === filter);

  return (
    <div className="max-w-5xl mx-auto space-y-6 anim-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary font-heading">Symbiosis Matches</h1>
          <p className="text-textSec mt-1 text-sm">Potential collaborations based on your waste resources.</p>
        </div>
        <div className="flex items-center gap-1 bg-white border border-gray-100 rounded-lg p-1 shadow-sm">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-all duration-150 ${
                filter === f ? 'bg-primary text-white shadow-sm' : 'text-textSec hover:text-secondary'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Matches', value: mockMatches.length, color: 'text-secondary' },
          { label: 'New This Week', value: mockMatches.filter(m => m.status === 'New Match').length, color: 'text-accent' },
          { label: 'In Progress', value: mockMatches.filter(m => m.status === 'Contacted').length, color: 'text-primary' },
        ].map((s, i) => (
          <div key={i} className="card p-4 text-center">
            <p className={`text-2xl font-bold font-heading ${s.color}`}>{s.value}</p>
            <p className="text-xs text-textSec mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Match Cards */}
      {filtered.length > 0 ? (
        <div className="space-y-4">
          {filtered.map(match => <MatchCard key={match.id} match={match} />)}
        </div>
      ) : (
        <div className="card py-20 text-center">
          <Users className="w-12 h-12 text-gray-200 mx-auto mb-4" />
          <h3 className="font-bold text-secondary mb-2">No matches found</h3>
          <p className="text-textSec text-sm">Keep listing waste resources to attract potential partners.</p>
        </div>
      )}
    </div>
  );
};

export default Matches;
