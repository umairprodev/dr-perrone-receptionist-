import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import ChatWidget, { ChatTrigger } from './components/ChatWidget';
import HowItWorks from './components/HowItWorks';
import BeforeAfter from './components/BeforeAfter';
import Scenarios from './components/Scenarios';
import LeadForm from './components/LeadForm';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';

export default function App() {
  const [chatOpen, setChatOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [leadCount, setLeadCount] = useState(0);

  // Load lead count from localStorage
  useEffect(() => {
    const leads = JSON.parse(localStorage.getItem('drperrone_leads') || '[]');
    setLeadCount(leads.length);
  }, []);

  const handleLeadCaptured = (lead) => {
    setLeadCount((n) => n + 1);
    // In production: trigger CRM webhook, SMS, email notifications
  };

  const openChat = () => {
    setChatOpen(true);
    setHasUnread(false);
  };

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Admin nav bar */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur border-b border-cream-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
            <span className="text-white text-xs font-bold">P</span>
          </div>
          <div>
            <span className="font-display text-base font-medium text-slate-800 hidden sm:inline">
              Dr. Marielaina Perrone DDS
            </span>
            <span className="font-display text-base font-medium text-slate-800 sm:hidden">Dr. Perrone DDS</span>
            <span className="ml-2 text-xs text-yellow-600 font-medium bg-yellow-50 border border-yellow-200 rounded-full px-2 py-0.5">
              AI Demo
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setDashboardOpen(true)}
            className="flex items-center gap-2 text-sm text-gray-600 border border-gray-200 rounded-full px-4 py-2 hover:bg-gray-50 transition-colors"
          >
            <span className="hidden sm:inline">Lead Dashboard</span>
            {leadCount > 0 && (
              <span className="bg-yellow-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {leadCount + 3}
              </span>
            )}
          </button>
          <button
            onClick={openChat}
            className="btn-primary text-sm py-2 px-5"
          >
            Try Demo
          </button>
        </div>
      </div>

      {/* Main content with top padding for fixed nav */}
      <div className="pt-14">
        {/* Hero */}
        <Hero onOpenChat={openChat} />

        {/* How It Works */}
        <HowItWorks />

        {/* Before vs After */}
        <BeforeAfter />

        {/* Scenarios */}
        <Scenarios />

        {/* Lead Form + Services section */}
        <section className="py-24 bg-cream-100">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left: form */}
              <div>
                <p className="section-label">Book Your Visit</p>
                <h2 className="font-display text-4xl md:text-5xl font-light text-slate-900 mb-3">
                  Request a Consultation
                </h2>
                <div className="gold-divider mx-0 mb-6" />
                <p className="text-gray-500 mb-8 font-light">
                  Fill in your details below and our AI receptionist will log your enquiry immediately.
                  The team will follow up within 90 minutes during office hours.
                </p>
                <LeadForm onLeadCaptured={handleLeadCaptured} />
              </div>

              {/* Right: services + practice info */}
              <div className="space-y-6">
                <div className="card">
                  <p className="section-label">Our Services</p>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    {[
                      { icon: '✨', name: 'Porcelain Veneers' },
                      { icon: '🦷', name: 'Dental Implants' },
                      { icon: '😁', name: 'Smile Makeovers' },
                      { icon: '💉', name: 'Botox & Aesthetics' },
                      { icon: '⚡', name: 'Teeth Whitening' },
                      { icon: '🚨', name: 'Emergency Dentistry' },
                      { icon: '👑', name: 'Crowns & Bridges' },
                      { icon: '👨‍👩‍👧', name: 'Family Dentistry' },
                      { icon: '🔧', name: 'TMJ Treatment' },
                      { icon: '🩺', name: 'Preventive Care' },
                    ].map(({ icon, name }) => (
                      <div
                        key={name}
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-cream-50 border border-cream-200 hover:bg-cream-100 transition-colors"
                      >
                        <span className="text-lg">{icon}</span>
                        <span className="text-sm text-gray-700 font-medium">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card bg-gradient-to-br from-slate-900 to-slate-800 border-0 text-white">
                  <p className="text-yellow-400 text-xs tracking-widest uppercase font-semibold mb-3">Practice Information</p>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start gap-3">
                      <span className="text-yellow-400 mt-0.5">📍</span>
                      <div>
                        <p className="text-white font-medium">2551 N. Green Valley Pkwy, Suite A405</p>
                        <p className="text-white/50">Henderson, NV 89014</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-yellow-400">📞</span>
                      <a href="tel:7024582929" className="text-white hover:text-yellow-400 transition-colors font-medium">
                        702-458-2929
                      </a>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-yellow-400 mt-0.5">⏰</span>
                      <div className="text-white/70 text-xs space-y-0.5">
                        <p>Mon–Thu: 8:00 AM – 5:00 PM</p>
                        <p>Friday: 8:00 AM – 3:00 PM</p>
                        <p>Saturday: By appointment</p>
                        <p className="text-yellow-400/80 font-medium mt-1">AI Receptionist: 24/7 ✓</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Testimonial */}
                <div className="card border-l-4 border-l-yellow-500">
                  <p className="text-gray-600 text-sm italic leading-relaxed">
                    "Dr. Perrone transformed my smile completely. I was nervous but the whole team made me feel
                    so comfortable. The veneers look absolutely natural — I couldn't be happier!"
                  </p>
                  <div className="flex items-center gap-2 mt-4">
                    <div className="flex text-yellow-400 text-xs">★★★★★</div>
                    <p className="text-xs text-gray-400 font-medium">— Amanda R., Henderson NV</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <Footer onOpenDashboard={() => setDashboardOpen(true)} onOpenChat={openChat} />

      {/* Chat Widget */}
      {chatOpen ? (
        <ChatWidget
          isOpen={chatOpen}
          onClose={() => setChatOpen(false)}
          onLeadCaptured={handleLeadCaptured}
        />
      ) : (
        <ChatTrigger onClick={openChat} hasUnread={hasUnread} />
      )}

      {/* Lead Dashboard Modal */}
      <Dashboard
        isOpen={dashboardOpen}
        onClose={() => setDashboardOpen(false)}
      />
    </div>
  );
}
