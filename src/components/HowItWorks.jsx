import React, { useEffect, useRef } from 'react';
import { MessageSquare, Zap, ClipboardList, Bell } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    step: '01',
    title: 'Patient Sends Enquiry',
    desc: 'A new or prospective patient visits your website, messages your chat widget, or reaches out after hours. They have a question, a concern, or they want to book.',
    color: 'from-blue-500 to-blue-600',
    accent: 'text-blue-500',
    bgAccent: 'bg-blue-50',
  },
  {
    icon: Zap,
    step: '02',
    title: 'AI Replies Instantly',
    desc: 'Aria, your AI receptionist, responds within seconds. It answers questions about services, pricing, location, and hours — warmly and professionally, 24/7.',
    color: 'from-yellow-500 to-yellow-600',
    accent: 'text-yellow-600',
    bgAccent: 'bg-yellow-50',
  },
  {
    icon: ClipboardList,
    step: '03',
    title: 'Lead Details Are Captured',
    desc: "Aria gently guides the patient to share their name, phone, email, service interest, preferred time, and urgency — so nothing falls through the cracks.",
    color: 'from-emerald-500 to-emerald-600',
    accent: 'text-emerald-600',
    bgAccent: 'bg-emerald-50',
  },
  {
    icon: Bell,
    step: '04',
    title: 'Staff Gets Ready-to-Follow-Up Info',
    desc: 'Your front desk team receives a complete patient card with all details, instantly via email, SMS, and CRM — ready to confirm the appointment with one call.',
    color: 'from-purple-500 to-purple-600',
    accent: 'text-purple-600',
    bgAccent: 'bg-purple-50',
  },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    const reveals = sectionRef.current?.querySelectorAll('.reveal');
    reveals?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <p className="section-label">The Process</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-slate-900 mb-4">
            How It Works
          </h2>
          <div className="gold-divider" />
          <p className="text-gray-500 max-w-xl mx-auto text-lg font-light">
            From first message to confirmed appointment — fully automated, beautifully simple.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(({ icon: Icon, step, title, desc, color, accent, bgAccent }, i) => (
            <div
              key={step}
              className="reveal relative group"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Connector line (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-[calc(100%+12px)] w-6 h-px bg-gray-200 z-10" />
              )}

              <div className="bg-cream-50 rounded-2xl p-6 border border-cream-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 h-full">
                {/* Step number */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-md`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <span className={`font-display text-4xl font-light ${accent} opacity-30`}>{step}</span>
                </div>

                <h3 className="font-display text-xl font-medium text-slate-900 mb-3 leading-snug">
                  {title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center reveal">
          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-50 to-cream-100 border border-yellow-200/60 rounded-2xl px-8 py-5">
            <span className="text-2xl">⏱️</span>
            <div className="text-left">
              <p className="font-semibold text-slate-800 text-sm">Average enquiry-to-follow-up time</p>
              <p className="text-yellow-700 font-display text-2xl font-medium">Under 90 seconds</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
