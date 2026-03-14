import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layers, CheckCircle, Eye, EyeOff } from 'lucide-react';

const industryTypes = ['Manufacturing', 'Energy', 'Construction', 'Agriculture', 'Chemical', 'Textile', 'Automotive', 'Food Processing', 'Recycling', 'Mining'];

const Register = ({ setAuth, setUser }) => {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({ name: '', type: '', location: '', email: '', password: '' });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    // Real: await axios.post('/api/auth/register', formData);
    setSuccess(true);
    setLoading(false);
    setTimeout(() => {
      const userData = { name: formData.name, type: formData.type, email: formData.email };
      localStorage.setItem('token', 'demo-token-123');
      localStorage.setItem('user', JSON.stringify(userData));
      setAuth(true);
      setUser(userData);
      navigate('/dashboard');
    }, 1500);
  };

  if (success) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-background px-4">
        <div className="text-center anim-fade-up">
          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-accent" />
          </div>
          <h2 className="text-2xl font-bold text-secondary mb-2">Registration Successful!</h2>
          <p className="text-textSec">Redirecting you to the dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-primary rounded-xl mb-4">
            <Layers className="text-white w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-secondary font-heading">Register Your Industry</h2>
          <p className="text-textSec text-sm mt-1">Join India's leading industrial symbiosis network</p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Industry Name *</label>
              <input
                name="name"
                type="text"
                required
                placeholder="e.g. Acme Manufacturing Pvt. Ltd."
                className="input"
                onChange={handleChange}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="label">Industry Type *</label>
                <select name="type" required className="input" onChange={handleChange} defaultValue="">
                  <option value="" disabled>Select Type</option>
                  {industryTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Location *</label>
                <input
                  name="location"
                  type="text"
                  required
                  placeholder="City, State"
                  className="input"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label className="label">Business Email *</label>
              <input
                name="email"
                type="email"
                required
                placeholder="contact@company.com"
                className="input"
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="label">Password *</label>
              <div className="relative">
                <input
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  required
                  placeholder="Min. 8 characters"
                  className="input pr-10"
                  onChange={handleChange}
                />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-textSec" onClick={() => setShowPass(!showPass)}>
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2 pt-1">
              <input type="checkbox" required className="mt-0.5 accent-primary" id="terms" />
              <label htmlFor="terms" className="text-xs text-textSec leading-relaxed">
                I agree to the <span className="text-primary font-medium cursor-pointer hover:underline">Terms of Service</span> and <span className="text-primary font-medium cursor-pointer hover:underline">Privacy Policy</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 text-base disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating Account...
                </span>
              ) : 'Create Industry Account'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-gray-50 text-center">
            <p className="text-sm text-textSec">
              Already registered?{' '}
              <Link to="/login" className="text-primary font-semibold hover:underline">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
