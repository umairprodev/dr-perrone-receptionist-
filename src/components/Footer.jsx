import React from 'react';
import { MapPin, Phone, Globe, Sparkles } from 'lucide-react';

export default function Footer({ onOpenDashboard, onOpenChat }) {
  return (
    <footer className="bg-slate-900 border-t border-white/10">
      {/* Book Demo CTA */}
      <div className="bg-gradient-to-br from-yellow-700/30 via-yellow-600/20 to-yellow-700/10 border-b border-yellow-600/20">
        <div className="max-w-4xl mx-auto px-6 py-16 text-center">
          <p className="section-label text-yellow-400 mb-4">Ready to See It Live?</p>
          <h3 className="font-display text-4xl md:text-5xl font-light text-white mb-4">
            Let's Build This for Your Practice
          </h3>
          <p className="text-white/50 text-lg mb-8 max-w-lg mx-auto font-light">
            Book a 20-minute demo call and we'll show you how this works with your real website, SMS, and CRM.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:demo@example.com?subject=AI Receptionist Demo - Dr Perrone"
              className="btn-primary"
            >
              📅 Book a Free Demo Call
            </a>
            <button
              onClick={onOpenChat}
              className="btn-outline border-white/30 text-white/80 hover:bg-white/10 hover:border-white/50"
            >
              Try the Demo Chat →
            </button>
          </div>
        </div>
      </div>

      {/* Practice info */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
              <Sparkles size={14} className="text-white" />
            </div>
            <div>
              <p className="text-white font-display text-lg leading-tight">Dr. Marielaina Perrone</p>
              <p className="text-yellow-400 text-xs">DDS · Henderson, NV</p>
            </div>
          </div>
          <p className="text-white/40 text-sm leading-relaxed">
            Family, implant, and cosmetic dentistry serving Henderson and the greater Las Vegas area.
          </p>
        </div>

        <div>
          <p className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-4">Services</p>
          <ul className="space-y-1.5 text-white/40 text-sm">
            {['Porcelain Veneers', 'Dental Implants', 'Smile Makeovers', 'Botox & Aesthetics', 'Teeth Whitening', 'Emergency Dentistry'].map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-white/60 text-xs uppercase tracking-widest font-semibold mb-4">Contact</p>
          <div className="space-y-3">
            <a href="tel:7024582929" className="flex items-center gap-2.5 text-white/60 hover:text-yellow-400 transition-colors text-sm group">
              <Phone size={14} className="text-yellow-600 group-hover:text-yellow-400" />
              702-458-2929
            </a>
            <div className="flex items-start gap-2.5 text-white/60 text-sm">
              <MapPin size={14} className="text-yellow-600 mt-0.5 flex-shrink-0" />
              2551 N. Green Valley Pkwy #A405<br />Henderson, NV 89014
            </div>
            <a href="https://drperrone.com" target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-white/60 hover:text-yellow-400 transition-colors text-sm group">
              <Globe size={14} className="text-yellow-600 group-hover:text-yellow-400" />
              drperrone.com
            </a>
          </div>
          <button
            onClick={onOpenDashboard}
            className="mt-6 text-xs text-yellow-600/70 hover:text-yellow-500 transition-colors underline underline-offset-2"
          >
            View Lead Dashboard (Demo)
          </button>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 px-6 py-5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-white/20 text-xs">
            © 2025 AI Receptionist Demo for Dr. Marielaina Perrone DDS. Demo purposes only.
          </p>
          <p className="text-white/20 text-xs">
            This is a demo. Live version connects with website, SMS, WhatsApp, email & CRM.
          </p>
        </div>
      </div>
    </footer>
  );
}
