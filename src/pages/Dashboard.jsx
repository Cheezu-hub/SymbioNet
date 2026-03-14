import React from 'react';
import { Link } from 'react-router-dom';
import { Package, Activity, Recycle, PlusCircle, ShoppingBag, Users, ArrowRight, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const stats = [
  { label: 'Waste Listings', value: '12', change: '+3 this month', icon: Package, color: 'text-primary', bg: 'bg-primary/8' },
  { label: 'Potential Matches', value: '7', change: '+2 new', icon: Users, color: 'text-accent', bg: 'bg-accent/8' },
  { label: 'Resources Reused', value: '850 T', change: 'Total exchanged', icon: Recycle, color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Revenue Saved', value: '₹4.2L', change: 'Est. savings', icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-50' },
];

const quickActions = [
  { icon: PlusCircle, label: 'Add Waste Resource', desc: 'List a new material', path: '/add-waste', color: 'btn-accent' },
  { icon: ShoppingBag, label: 'Browse Marketplace', desc: 'Discover resources', path: '/marketplace', color: 'btn-primary' },
  { icon: Users, label: 'View Matches', desc: 'See potential partners', path: '/matches', color: 'btn-outline' },
];

const activities = [
  { type: 'posted', icon: Package, text: 'Fly Ash (500T) posted to marketplace', time: '2 hours ago', status: 'success' },
  { type: 'match', icon: Users, text: 'New match found with Cement Factory Ltd.', time: '5 hours ago', status: 'info' },
  { type: 'updated', icon: Activity, text: 'Steel Scrap listing quantity updated', time: '1 day ago', status: 'warning' },
  { type: 'posted', icon: Package, text: 'Wood Chips (80T) listed for exchange', time: '2 days ago', status: 'success' },
  { type: 'match', icon: Users, text: 'Match request received from BioEnergy Corp', time: '3 days ago', status: 'info' },
];

const listings = [
  { material: 'Fly Ash', qty: '500 Tons/Month', status: 'Active', matches: 3 },
  { material: 'Steel Scrap', qty: '200 Tons', status: 'Active', matches: 2 },
  { material: 'Wood Chips', qty: '80 Tons/Week', status: 'Pending', matches: 0 },
];

const statusColors = {
  success: 'bg-accent/10 text-accent',
  info: 'bg-primary/10 text-primary',
  warning: 'bg-amber-50 text-amber-600',
};

const Dashboard = ({ user }) => {
  return (
    <div className="max-w-6xl mx-auto space-y-6 anim-fade-in">
      {/* Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-secondary font-heading">
            Welcome back, {user?.name || 'Industry'} 👋
          </h1>
          <p className="text-textSec mt-1 text-sm">Here's an overview of your industrial symbiosis activities.</p>
        </div>
        <Link to="/add-waste" className="btn-accent text-sm py-2.5 px-5 shrink-0">
          <PlusCircle className="w-4 h-4" /> Add Waste Resource
        </Link>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s, i) => (
          <div key={i} className="card p-5 flex items-start gap-4">
            <div className={`${s.bg} p-3 rounded-xl shrink-0`}>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <div>
              <p className="text-xs text-textSec font-medium mb-0.5">{s.label}</p>
              <h3 className="text-2xl font-bold text-secondary font-heading">{s.value}</h3>
              <p className="text-xs text-textSec mt-0.5">{s.change}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="card p-5">
          <h3 className="font-bold text-secondary mb-4 text-sm uppercase tracking-wide text-textSec">Quick Actions</h3>
          <div className="space-y-3">
            {quickActions.map((a, i) => (
              <Link key={i} to={a.path} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 border border-gray-100 transition-colors group">
                <div className="w-9 h-9 bg-primary/8 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-primary/15 transition-colors">
                  <a.icon className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-secondary">{a.label}</p>
                  <p className="text-xs text-textSec">{a.desc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
              </Link>
            ))}
          </div>
        </div>

        {/* My Listings */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-secondary text-sm uppercase tracking-wide text-textSec">My Listings</h3>
            <Link to="/marketplace" className="text-xs text-primary hover:underline font-medium">View All</Link>
          </div>
          <div className="space-y-3">
            {listings.map((l, i) => (
              <div key={i} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-semibold text-secondary">{l.material}</p>
                  <p className="text-xs text-textSec">{l.qty}</p>
                </div>
                <div className="text-right">
                  <span className={`badge text-xs ${l.status === 'Active' ? 'bg-accent/10 text-accent' : 'bg-amber-50 text-amber-600'}`}>
                    {l.status}
                  </span>
                  {l.matches > 0 && (
                    <p className="text-xs text-textSec mt-0.5">{l.matches} matches</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-secondary text-sm uppercase tracking-wide text-textSec">Recent Activity</h3>
          </div>
          <div className="space-y-3">
            {activities.map((a, i) => (
              <div key={i} className="flex gap-3 py-2 border-b border-gray-50 last:border-0">
                <div className={`w-7 h-7 rounded-full ${statusColors[a.status]} flex items-center justify-center shrink-0 mt-0.5`}>
                  <a.icon className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-secondary font-medium leading-relaxed">{a.text}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3 text-gray-300" />
                    <span className="text-xs text-gray-400">{a.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
