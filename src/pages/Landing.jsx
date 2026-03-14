import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Recycle, TrendingUp, ShieldCheck, Users, Factory, Leaf, ChevronRight, Globe, Zap, Award } from 'lucide-react';

const stats = [
  { value: '2,400+', label: 'Industries Connected', icon: Factory },
  { value: '850K T', label: 'Waste Reused', icon: Recycle },
  { value: '34%', label: 'CO₂ Reduction', icon: Leaf },
  { value: '98%', label: 'Match Accuracy', icon: Award },
];

const steps = [
  { step: '01', title: 'Register Industry', desc: 'Create your verified industry profile with type, location, and resource needs.' },
  { step: '02', title: 'List Waste Materials', desc: 'Upload available waste materials with quantity, quality, and availability details.' },
  { step: '03', title: 'Platform Finds Matches', desc: 'Our algorithm intelligently matches waste providers with resource seekers.' },
  { step: '04', title: 'Collaborate & Reuse', desc: 'Connect directly, negotiate terms, and close symbiosis agreements.' },
];

const benefits = [
  { icon: Recycle, title: 'Waste Reduction', desc: 'Divert industrial waste from landfills by turning byproducts into valuable inputs for other industries.', color: 'text-primary', bg: 'bg-primary/8' },
  { icon: TrendingUp, title: 'Lower Raw Material Costs', desc: 'Source secondary raw materials at significantly reduced costs compared to virgin material procurement.', color: 'text-accent', bg: 'bg-accent/8' },
  { icon: ShieldCheck, title: 'Environmental Sustainability', desc: 'Meet ESG goals and environmental compliance requirements through certified industrial symbiosis.', color: 'text-blue-600', bg: 'bg-blue-50' },
  { icon: Users, title: 'Industrial Collaboration', desc: 'Build long-term B2B relationships with nearby industries in your regional ecosystem.', color: 'text-violet-600', bg: 'bg-violet-50' },
  { icon: Globe, title: 'Circular Economy', desc: 'Actively participate in and contribute to the shift from a linear to a circular industrial model.', color: 'text-amber-600', bg: 'bg-amber-50' },
  { icon: Zap, title: 'Fast Matching', desc: 'AI-powered matching engine finds compatible industry partners within minutes of listing.', color: 'text-rose-500', bg: 'bg-rose-50' },
];

const testimonials = [
  { quote: 'We reduced our fly ash disposal costs by 60% within the first quarter of joining SymbioTech.', name: 'Rajesh Mehta', role: 'Operations Director', company: 'NTPC Power Station' },
  { quote: 'Found a consistent supply of steel scrap for our rolling mill. The platform is remarkably efficient.', name: 'Priya Sharma', role: 'Procurement Head', company: 'JSW Steel Ltd.' },
  { quote: 'Our wood chip waste now generates revenue instead of disposal costs. A game changer for us.', name: 'Ankit Verma', role: 'Sustainability Manager', company: 'Green Furniture Co.' },
];

const Landing = ({ auth }) => {
  return (
    <div className="overflow-x-hidden">

      {/* Hero */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f0f9ff_0%,#ffffff_50%,#f0fdf4_100%)] opacity-60" />
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
          <div className="w-full h-full" style={{backgroundImage: 'radial-gradient(circle at 70% 50%, #1F7A8C 0%, transparent 60%)'}} />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-20 lg:py-28">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-primary/8 border border-primary/15 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-8 anim-fade-up">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              India's #1 Industrial Symbiosis Platform
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary leading-tight mb-6 anim-fade-up-1">
              Transform Industrial Waste<br />
              into <span className="text-primary relative">
                Valuable Resources
                <span className="absolute bottom-1 left-0 right-0 h-0.5 bg-primary/30 rounded" />
              </span>
            </h1>

            <p className="text-lg md:text-xl text-textSec max-w-2xl mb-10 leading-relaxed anim-fade-up-2">
              A digital platform connecting industries to reuse waste materials and build a sustainable circular economy. Join 2,400+ industries already saving costs and reducing emissions.
            </p>

            <div className="flex flex-wrap gap-4 anim-fade-up-3">
              <Link to="/marketplace" className="btn-primary text-base px-8 py-3.5">
                Explore Marketplace <ArrowRight className="w-5 h-5" />
              </Link>
              {!auth && (
                <Link to="/register" className="btn-outline text-base px-8 py-3.5">
                  Register Industry <ChevronRight className="w-5 h-5" />
                </Link>
              )}
            </div>

            <div className="flex items-center gap-6 mt-10 anim-fade-up-4">
              <div className="flex -space-x-2">
                {['P','R','A','J'].map((l, i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-white flex items-center justify-center text-xs font-bold text-white">{l}</div>
                ))}
              </div>
              <p className="text-sm text-textSec"><span className="font-semibold text-secondary">240+</span> new industries joined this month</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-secondary py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold text-white font-heading mb-1">{s.value}</div>
                <div className="text-sm text-slate-400 font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">Simple Process</p>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary">How It Works</h2>
            <p className="text-textSec mt-4 max-w-xl mx-auto">From registration to resource exchange in four simple steps.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6 relative">
            <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20" />
            {steps.map((s, i) => (
              <div key={i} className="relative text-center group">
                <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center mx-auto mb-5 font-bold text-lg shadow-lg shadow-primary/25 group-hover:scale-105 transition-transform duration-200">
                  {s.step}
                </div>
                <h3 className="font-bold text-secondary mb-2 font-heading">{s.title}</h3>
                <p className="text-sm text-textSec leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-3">Why SymbioTech</p>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary">Platform Benefits</h2>
            <p className="text-textSec mt-4 max-w-xl mx-auto">Everything your industry needs to participate in the circular economy.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <div key={i} className="card p-6 group cursor-default">
                <div className={`w-11 h-11 ${b.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <b.icon className={`w-5 h-5 ${b.color}`} />
                </div>
                <h3 className="font-bold text-secondary mb-2">{b.title}</h3>
                <p className="text-sm text-textSec leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">Success Stories</p>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary">Trusted by Industry Leaders</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="card p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <div key={j} className="w-4 h-4 bg-amber-400 rounded-sm" />
                  ))}
                </div>
                <p className="text-textSec text-sm leading-relaxed mb-5 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3 border-t border-gray-50 pt-4">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center font-bold text-secondary text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-secondary text-sm">{t.name}</p>
                    <p className="text-xs text-textSec">{t.role} · {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      {!auth && (
        <section className="py-20 bg-secondary">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Join the Circular Economy?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">Register your industry today and start turning waste into valuable resources.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/register" className="btn-accent text-base px-8 py-3.5">
                Register Industry <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/marketplace" className="btn-outline text-base px-8 py-3.5 border-white/20 text-white hover:bg-white/10">
                Browse Marketplace
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-secondary border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary p-1.5 rounded-lg"><Recycle className="text-white w-4 h-4" /></div>
                <span className="font-heading font-bold text-white">SymbioTech</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs">India's leading digital platform for industrial symbiosis and circular economy resource exchange.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm mb-4">Platform</h4>
              <div className="space-y-2">
                {['Marketplace', 'How It Works', 'Pricing', 'API'].map(l => (
                  <p key={l} className="text-slate-400 text-sm hover:text-white cursor-pointer transition-colors">{l}</p>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm mb-4">Company</h4>
              <div className="space-y-2">
                {['About Us', 'Blog', 'Careers', 'Contact'].map(l => (
                  <p key={l} className="text-slate-400 text-sm hover:text-white cursor-pointer transition-colors">{l}</p>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-slate-500 text-xs">© 2025 SymbioTech. All rights reserved.</p>
            <p className="text-slate-500 text-xs">Built for India's Circular Economy</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
