import React, { useEffect, useRef } from 'react';
import { X, Check } from 'lucide-react';

const before = [
  'Missed calls go to voicemail — never returned',
  'After-hours enquiries sit until Monday morning',
  'No system to capture lead details consistently',
  'New patients choose a competitor while you sleep',
  'Front desk overwhelmed answering the same questions',
  'No visibility into how many enquiries were lost',
];

const after = [
  'Every enquiry answered in under 90 seconds',
  '24/7 coverage — weekend, holiday, and late nights',
  'Full patient details captured automatically every time',
  'New patients feel heard and stay loyal to your practice',
  'Front desk freed to focus on in-office patients',
  'Complete dashboard of every lead, neatly organized',
];

export default function BeforeAfter() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-gradient-to-b from-cream-100 to-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <p className="section-label">The Transformation</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-slate-900 mb-4">
            Before vs. After
          </h2>
          <div className="gold-divider" />
          <p className="text-gray-500 max-w-xl mx-auto text-lg font-light">
            See exactly what changes when an AI receptionist joins Dr. Perrone's practice.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 reveal">
          {/* Before card */}
          <div className="bg-white rounded-3xl border-2 border-red-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="bg-gradient-to-r from-red-50 to-red-100/50 border-b border-red-100 px-8 py-5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-red-100 flex items-center justify-center">
                <X size={18} className="text-red-500" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-red-400 font-semibold mb-0.5">Without AI Receptionist</p>
                <h3 className="font-display text-2xl font-medium text-red-700">Before</h3>
              </div>
            </div>
            <div className="p-8 space-y-4">
              {before.map((item) => (
                <div key={item} className="flex items-start gap-3 group">
                  <div className="w-5 h-5 rounded-full bg-red-50 border border-red-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X size={10} className="text-red-400" strokeWidth={3} />
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
            <div className="bg-red-50/50 border-t border-red-100 px-8 py-4">
              <p className="text-red-600 text-sm font-medium text-center">
                💸 Estimated lost revenue: $5,000–$20,000/month
              </p>
            </div>
          </div>

          {/* After card */}
          <div className="bg-white rounded-3xl border-2 border-emerald-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 relative">
            {/* Gold corner accent */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-yellow-400/10 to-transparent rounded-bl-3xl" />

            <div className="bg-gradient-to-r from-emerald-50 to-emerald-100/50 border-b border-emerald-100 px-8 py-5 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center">
                <Check size={18} className="text-emerald-600" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-emerald-500 font-semibold mb-0.5">With AI Receptionist</p>
                <h3 className="font-display text-2xl font-medium text-emerald-700">After</h3>
              </div>
            </div>
            <div className="p-8 space-y-4">
              {after.map((item) => (
                <div key={item} className="flex items-start gap-3 group">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={10} className="text-emerald-600" strokeWidth={3} />
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed font-medium">{item}</p>
                </div>
              ))}
            </div>
            <div className="bg-gradient-to-r from-yellow-50 to-emerald-50 border-t border-emerald-100 px-8 py-4">
              <p className="text-emerald-700 text-sm font-medium text-center">
                📈 Typical result: 30–60% more consultations booked
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
