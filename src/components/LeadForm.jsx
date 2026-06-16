import React, { useState } from 'react';
import { CheckCircle, Send } from 'lucide-react';

const SERVICES = [
  'Porcelain Veneers',
  'Dental Implants',
  'Smile Makeover',
  'Teeth Whitening',
  'Botox / Facial Aesthetics',
  'Crowns & Bridges',
  'Emergency Dentistry',
  'Family / Routine Care',
  'TMJ Treatment',
  'Other',
];

export default function LeadForm({ onLeadCaptured }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    preferredTime: '',
    urgency: 'flexible',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate submission delay
    await new Promise((r) => setTimeout(r, 1200));

    const lead = { ...form, id: Date.now(), timestamp: new Date().toISOString() };

    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem('drperrone_leads') || '[]');
    localStorage.setItem('drperrone_leads', JSON.stringify([lead, ...existing]));

    // -----------------------------------------------
    // INTEGRATION POINT: real form submission
    // -----------------------------------------------
    // await fetch('/api/leads', { method: 'POST', body: JSON.stringify(lead) });
    // await sendToCRM(lead);
    // await sendSMSNotification(lead);
    // -----------------------------------------------

    if (onLeadCaptured) onLeadCaptured(lead);
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-3xl p-10 text-center shadow-sm border border-cream-200">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} className="text-emerald-600" />
        </div>
        <h3 className="font-display text-3xl text-slate-800 mb-2">Thank you, {form.name}!</h3>
        <p className="text-gray-500 mb-6">
          Our team will contact you shortly to confirm your appointment at Dr. Perrone's office.
        </p>
        <div className="bg-cream-50 rounded-2xl p-4 text-left space-y-2 text-sm text-gray-600 mb-6">
          <p><span className="font-semibold">Service:</span> {form.service}</p>
          <p><span className="font-semibold">Preferred time:</span> {form.preferredTime}</p>
          <p><span className="font-semibold">Contact:</span> {form.phone} · {form.email}</p>
        </div>
        <p className="text-xs text-gray-400">📞 For urgent enquiries, call 702-458-2929</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-sm border border-cream-200 overflow-hidden">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-8 py-6">
        <p className="section-label text-yellow-400">Get Started Today</p>
        <h3 className="font-display text-3xl font-light text-white">Book a Consultation</h3>
        <p className="text-white/50 text-sm mt-1">We'll follow up within 90 minutes during office hours.</p>
      </div>

      <div className="p-8 space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Full Name *</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Jane Smith"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition-colors bg-gray-50 focus:bg-white"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Phone *</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              placeholder="702-555-0100"
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition-colors bg-gray-50 focus:bg-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Email *</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="jane@example.com"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition-colors bg-gray-50 focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Service Interested In *</label>
          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            required
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition-colors bg-gray-50 focus:bg-white appearance-none"
          >
            <option value="">Select a service…</option>
            {SERVICES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Preferred Appointment Time</label>
          <input
            type="text"
            name="preferredTime"
            value={form.preferredTime}
            onChange={handleChange}
            placeholder="e.g. Tuesday mornings, weekends, flexible"
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition-colors bg-gray-50 focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">How Soon Do You Need to Be Seen?</label>
          <div className="flex gap-3">
            {[
              { value: 'urgent', label: '🔴 Urgent', sub: 'Today/tomorrow' },
              { value: 'this-week', label: '🟡 This week', sub: 'Within 7 days' },
              { value: 'flexible', label: '🟢 Flexible', sub: '2–4 weeks' },
            ].map(({ value, label, sub }) => (
              <label key={value} className="flex-1 cursor-pointer">
                <input
                  type="radio"
                  name="urgency"
                  value={value}
                  checked={form.urgency === value}
                  onChange={handleChange}
                  className="sr-only"
                />
                <div className={`rounded-xl border-2 p-3 text-center transition-all duration-200 ${
                  form.urgency === value
                    ? 'border-yellow-500 bg-yellow-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <p className="text-xs font-semibold text-gray-700">{label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send size={16} />
              Request My Consultation
            </>
          )}
        </button>

        <p className="text-xs text-center text-gray-400">
          This is a demo form. Live version delivers to CRM, email & SMS instantly.
        </p>
      </div>
    </form>
  );
}
