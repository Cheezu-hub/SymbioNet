import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, Users, PlusCircle, Settings, BarChart2, HelpCircle } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Package, label: 'My Listings', path: '/dashboard' },
    { icon: Users, label: 'Matches', path: '/matches' },
    { icon: PlusCircle, label: 'Add Waste', path: '/add-waste' },
    { icon: BarChart2, label: 'Analytics', path: '/dashboard' },
    { icon: Settings, label: 'Settings', path: '/dashboard' },
  ];

  return (
    <aside className="hidden lg:flex w-60 shrink-0 flex-col bg-white border-r border-gray-100 min-h-[calc(100vh-4rem)] sticky top-16 self-start">
      <div className="p-4 space-y-0.5">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-3 mt-2">Main Menu</p>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path && item.path !== '/dashboard'
            ? true
            : location.pathname === item.path && item.label === 'Dashboard';
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                location.pathname === item.path && item.label !== 'My Listings' && item.label !== 'Analytics' && item.label !== 'Settings'
                  ? 'bg-primary/10 text-primary'
                  : 'text-textSec hover:bg-gray-50 hover:text-secondary'
              }`}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="mt-auto p-4">
        <div className="bg-gradient-to-br from-primary/8 to-accent/8 border border-primary/10 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <HelpCircle className="w-4 h-4 text-primary" />
            <h4 className="font-semibold text-secondary text-sm">Need Help?</h4>
          </div>
          <p className="text-xs text-textSec mb-3 leading-relaxed">Learn how to maximize your resource exchanges.</p>
          <button className="text-xs font-semibold text-primary hover:underline">
            View Documentation →
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
