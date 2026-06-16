import React, { useState, useEffect } from 'react';
import { X, RefreshCw, Download, Trash2, Phone, Mail, Clock, Zap } from 'lucide-react';

const URGENCY_COLORS = {
  urgent: { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500', label: '🔴 Urgent' },
  'this week': { bg: 'bg-yellow-100', text: 'text-yellow-700', dot: 'bg-yellow-500', label: '🟡 This week' },
  flexible: { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500', label: '🟢 Flexible' },
};

function getUrgencyStyle(urgency = '') {
  const lower = urgency.toLowerCase();
  if (lower.includes('urgent') || lower.includes('today') || lower.includes('tomorrow'))
    return URGENCY_COLORS.urgent;
  if (lower.includes('week') || lower.includes('soon'))
    return URGENCY_COLORS['this week'];
  return URGENCY_COLORS.flexible;
}

function LeadCard({ lead, onDelete }) {
  const urg = getUrgencyStyle(lead.urgency);
  const date = new Date(lead.timestamp);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden group">
      {/* Card header */}
      <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-white font-display text-lg font-medium">
            {(lead.name || '?')[0].toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-slate-800 text-sm">{lead.name || 'Unknown'}</p>
            <p className="text-xs text-gray-400">
              {date.toLocaleDateString([], { month: 'short', day: 'numeric' })} at{' '}
              {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${urg.bg} ${urg.text}`}>
            {urg.label}
          </span>
          <button
            onClick={() => onDelete(lead.id)}
            className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 transition-all duration-200 p-1"
            aria-label="Delete lead"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Card body */}
      <div className="px-5 py-4 grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2">
          <Phone size={13} className="text-yellow-600 flex-shrink-0" />
          <span className="text-xs text-gray-600 truncate">{lead.phone || '—'}</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail size={13} className="text-yellow-600 flex-shrink-0" />
          <span className="text-xs text-gray-600 truncate">{lead.email || '—'}</span>
        </div>
        <div className="flex items-center gap-2 col-span-2">
          <Zap size={13} className="text-yellow-600 flex-shrink-0" />
          <span className="text-xs text-gray-700 font-medium truncate">{lead.service || 'Not specified'}</span>
        </div>
        <div className="flex items-center gap-2 col-span-2">
          <Clock size={13} className="text-yellow-600 flex-shrink-0" />
          <span className="text-xs text-gray-600 truncate">{lead.preferredTime || 'Flexible'}</span>
        </div>
      </div>

      {/* Follow up status */}
      <div className="px-5 py-3 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between">
        <span className="text-xs text-emerald-600 font-medium flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
          Lead captured · Ready to follow up
        </span>
        <button className="text-xs text-yellow-600 font-semibold hover:text-yellow-700 transition-colors">
          Mark Contacted →
        </button>
      </div>
    </div>
  );
}

const DEMO_LEADS = [
  {
    id: 9999,
    name: 'Sarah Mitchell',
    phone: '702-555-0182',
    email: 'sarah.m@email.com',
    service: 'Porcelain Veneers / Smile Makeover',
    preferredTime: 'Saturday mornings',
    urgency: 'This week',
    timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
  },
  {
    id: 9998,
    name: 'James Torres',
    phone: '702-555-0247',
    email: 'jtorres@gmail.com',
    service: 'Dental Implants – lower molar',
    preferredTime: 'Weekday afternoons',
    urgency: 'Flexible',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
  },
  {
    id: 9997,
    name: 'Maria Gonzalez',
    phone: '702-555-0391',
    email: 'maria.g@yahoo.com',
    service: 'Emergency – broken tooth',
    preferredTime: 'ASAP',
    urgency: 'Urgent today',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
  },
];

export default function Dashboard({ isOpen, onClose }) {
  const [leads, setLeads] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('drperrone_leads') || '[]');
    setLeads([...stored, ...DEMO_LEADS]);
  }, [refreshKey, isOpen]);

  const handleDelete = (id) => {
    const updated = leads.filter((l) => l.id !== id);
    setLeads(updated);
    // Only remove from localStorage if it's a real lead (not demo)
    const stored = updated.filter((l) => ![9999, 9998, 9997].includes(l.id));
    localStorage.setItem('drperrone_leads', JSON.stringify(stored));
  };

  const handleClear = () => {
    localStorage.removeItem('drperrone_leads');
    setRefreshKey((k) => k + 1);
  };

  const exportCSV = () => {
    const headers = ['Name', 'Phone', 'Email', 'Service', 'Preferred Time', 'Urgency', 'Timestamp'];
    const rows = leads.map((l) => [
      l.name, l.phone, l.email, l.service, l.preferredTime, l.urgency, l.timestamp,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'drperrone_leads.csv';
    a.click();
  };

  if (!isOpen) return null;

  const urgentCount = leads.filter((l) =>
    (l.urgency || '').toLowerCase().includes('urgent')
  ).length;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-start justify-center overflow-y-auto py-6 px-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-8 py-6 flex items-center justify-between">
          <div>
            <p className="text-yellow-400 text-xs tracking-widest uppercase font-semibold mb-1">Admin Panel</p>
            <h2 className="font-display text-3xl font-light text-white">Lead Dashboard</h2>
            <p className="text-white/50 text-sm mt-1">Dr. Marielaina Perrone DDS · Henderson, NV</p>
          </div>
          <button
            onClick={onClose}
            className="text-white/50 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-xl"
          >
            <X size={20} />
          </button>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 bg-cream-50 border-b border-cream-200">
          <div className="px-6 py-4 text-center border-r border-cream-200">
            <p className="font-display text-3xl font-light text-slate-800">{leads.length}</p>
            <p className="text-xs text-gray-500 uppercase tracking-wider mt-0.5">Total Leads</p>
          </div>
          <div className="px-6 py-4 text-center border-r border-cream-200">
            <p className="font-display text-3xl font-light text-red-600">{urgentCount}</p>
            <p className="text-xs text-gray-500 uppercase tracking-wider mt-0.5">Urgent</p>
          </div>
          <div className="px-6 py-4 text-center">
            <p className="font-display text-3xl font-light text-emerald-600">{leads.length - urgentCount}</p>
            <p className="text-xs text-gray-500 uppercase tracking-wider mt-0.5">Scheduled</p>
          </div>
        </div>

        {/* Demo notice */}
        <div className="bg-blue-50 border-b border-blue-100 px-8 py-3 flex items-center gap-3">
          <span className="text-blue-500 text-xs">🔵</span>
          <p className="text-blue-700 text-xs">
            <span className="font-semibold">Demo mode:</span> Leads are stored locally. Live version syncs to CRM, email, and SMS automatically.
          </p>
        </div>

        {/* Actions */}
        <div className="px-8 py-4 border-b border-gray-100 flex items-center justify-between gap-4">
          <p className="text-sm text-gray-600 font-medium">
            {leads.length} patient {leads.length === 1 ? 'enquiry' : 'enquiries'} captured
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setRefreshKey((k) => k + 1)}
              className="flex items-center gap-1.5 text-xs text-gray-600 border border-gray-200 rounded-xl px-3 py-2 hover:bg-gray-50 transition-colors"
            >
              <RefreshCw size={12} />
              Refresh
            </button>
            <button
              onClick={exportCSV}
              className="flex items-center gap-1.5 text-xs text-white bg-slate-800 rounded-xl px-3 py-2 hover:bg-slate-700 transition-colors"
            >
              <Download size={12} />
              Export CSV
            </button>
            <button
              onClick={handleClear}
              className="flex items-center gap-1.5 text-xs text-red-600 border border-red-200 rounded-xl px-3 py-2 hover:bg-red-50 transition-colors"
            >
              <Trash2 size={12} />
              Clear Demo
            </button>
          </div>
        </div>

        {/* Leads grid */}
        <div className="p-8">
          {leads.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-5xl mb-4">📭</p>
              <p className="text-gray-400 text-lg font-light">No leads yet.</p>
              <p className="text-gray-400 text-sm mt-1">Try the chat widget to capture your first enquiry!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {leads.map((lead) => (
                <LeadCard key={lead.id} lead={lead} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </div>

        {/* Integration footer */}
        <div className="px-8 py-5 bg-gradient-to-r from-slate-50 to-cream-50 border-t border-gray-100">
          <p className="text-xs text-center text-gray-400 mb-3">Live version integrations</p>
          <div className="flex flex-wrap justify-center gap-2">
            {['GoHighLevel CRM', 'HubSpot', 'Twilio SMS', 'SendGrid Email', 'Google Sheets', 'Airtable', 'WhatsApp Business'].map((tool) => (
              <span key={tool} className="bg-white border border-gray-200 text-gray-500 text-xs rounded-full px-3 py-1.5 font-medium">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
