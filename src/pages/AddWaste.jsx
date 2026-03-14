import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Upload, Info } from 'lucide-react';

const wasteTypes = ['Fly Ash', 'Steel Scrap', 'Wood Chips', 'Plastic Waste', 'Chemical Byproduct', 'Organic Waste', 'Slag', 'Gypsum', 'Paper Waste', 'Glass Cullet', 'Other'];
const units = ['Tons', 'KG', 'KL', 'Liters', 'Cubic Meters'];
const frequencies = ['One-time', 'Daily', 'Weekly', 'Monthly', 'Quarterly'];

const AddWaste = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    wasteType: '', quantity: '', unit: 'Tons', frequency: 'Monthly',
    location: '', description: '', availability: '', contactName: '', contactPhone: ''
  });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    // Real: await axios.post('/api/waste/add', form, { headers: { Authorization: `Bearer ${token}` } });
    setSuccess(true);
    setLoading(false);
    setTimeout(() => navigate('/dashboard'), 2000);
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center anim-fade-up">
        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-accent" />
        </div>
        <h2 className="text-2xl font-bold text-secondary mb-2">Resource Listed Successfully!</h2>
        <p className="text-textSec">Your waste resource has been posted to the marketplace. Redirecting to dashboard...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-secondary font-heading">List Waste Resource</h1>
        <p className="text-textSec mt-1 text-sm">Provide details about the material available for industrial reuse.</p>
      </div>

      <div className="card p-7">
        <form onSubmit={handleSubmit} className="space-y-7">
          {/* Section 1 */}
          <div>
            <h3 className="text-sm font-bold text-secondary uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-5 h-5 bg-primary text-white rounded text-xs flex items-center justify-center font-bold">1</span>
              Material Details
            </h3>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="label">Waste Type *</label>
                <select name="wasteType" required className="input" onChange={handleChange} defaultValue="">
                  <option value="" disabled>Select Waste Type</option>
                  {wasteTypes.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Quantity *</label>
                <div className="flex gap-2">
                  <input
                    name="quantity"
                    type="number"
                    required
                    placeholder="e.g. 500"
                    className="input flex-1"
                    onChange={handleChange}
                  />
                  <select name="unit" className="input w-28 shrink-0" onChange={handleChange}>
                    {units.map(u => <option key={u}>{u}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="label">Availability Frequency *</label>
                <select name="frequency" className="input" onChange={handleChange}>
                  {frequencies.map(f => <option key={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Available From</label>
                <input type="date" name="availability" className="input" onChange={handleChange} />
              </div>
            </div>
          </div>

          <div className="border-t border-gray-50" />

          {/* Section 2 */}
          <div>
            <h3 className="text-sm font-bold text-secondary uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-5 h-5 bg-primary text-white rounded text-xs flex items-center justify-center font-bold">2</span>
              Location & Description
            </h3>
            <div className="space-y-5">
              <div>
                <label className="label">Pickup Location *</label>
                <input name="location" type="text" required placeholder="e.g. MIDC Industrial Zone, Pune" className="input" onChange={handleChange} />
              </div>
              <div>
                <label className="label">Material Description *</label>
                <textarea
                  name="description"
                  rows="4"
                  required
                  className="input resize-none"
                  placeholder="Describe material quality, composition, chemical properties, processing requirements, etc."
                  onChange={handleChange}
                />
                <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                  <Info className="w-3 h-3" /> More detail increases your chances of finding the right match.
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-50" />

          {/* Section 3 */}
          <div>
            <h3 className="text-sm font-bold text-secondary uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-5 h-5 bg-primary text-white rounded text-xs flex items-center justify-center font-bold">3</span>
              Contact Information
            </h3>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="label">Contact Person</label>
                <input name="contactName" type="text" placeholder="Full Name" className="input" onChange={handleChange} />
              </div>
              <div>
                <label className="label">Phone Number</label>
                <input name="contactPhone" type="tel" placeholder="+91 XXXXX XXXXX" className="input" onChange={handleChange} />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3 border-t border-gray-50">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-accent py-3 text-base disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Listing Resource...
                </span>
              ) : (
                <>
                  <Upload className="w-4 h-4" /> List Waste Resource
                </>
              )}
            </button>
            <Link to="/dashboard" className="btn-outline py-3 text-base sm:w-36 text-center">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddWaste;
