import React from 'react';
import { CheckCircle, Star, Clock, Shield } from 'lucide-react';

const stats = [
  { value: '< 90s', label: 'Response time' },
  { value: '24/7', label: 'Always on' },
  { value: '100%', label: 'Leads captured' },
  { value: '0', label: 'Missed enquiries' },
];

const badges = [
  { icon: Clock, text: 'Responds in under 90 seconds' },
  { icon: Shield, text: 'HIPAA-aware design' },
  { icon: Star, text: 'Built for Dr. Perrone DDS' },
];

export default function Hero({ onOpenChat }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-850 to-slate-900 min-h-screen flex flex-col justify-center">
      {/* Gold grain texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Soft gold radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-yellow-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top banner */}
      <div className="relative z-10 bg-gradient-to-r from-yellow-700/30 via-yellow-600/20 to-yellow-700/30 border-b border-yellow-600/20 py-2 px-4 text-center">
        <p className="text-xs text-yellow-300/80 tracking-widest uppercase font-medium">
          ✦ Live Demo — AI Receptionist for Dr. Marielaina Perrone DDS ✦
        </p>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 text-center">
        {/* Label */}
        <div className="inline-flex items-center gap-2 bg-yellow-600/10 border border-yellow-600/30 rounded-full px-5 py-2 mb-8">
          <span className="w-2 h-2 bg-green-400 rounded-full online-pulse" />
          <span className="text-yellow-300/90 text-xs tracking-widest uppercase font-semibold">AI Receptionist — Online Now</span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light text-white leading-tight mb-6">
          Never Miss a<br />
          <em className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 not-italic font-normal">
            New Patient
          </em>
          <br />
          Enquiry Again
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-white/60 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
          A 24/7 AI receptionist that answers patient questions, captures lead details,
          and helps book consultations for{' '}
          <span className="text-white/90 font-medium">Dr. Marielaina Perrone DDS</span> — even at 2 AM.
        </p>

        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {badges.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
              <Icon size={14} className="text-yellow-400" />
              <span className="text-white/70 text-xs font-medium">{text}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
          <button
            onClick={onOpenChat}
            className="btn-primary text-base group"
          >
            Try the Live Demo
            <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">→</span>
          </button>
          <a
            href="#how-it-works"
            className="btn-outline text-base border-white/30 text-white/80 hover:bg-white/10 hover:border-white/50"
          >
            See How It Works
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="font-display text-4xl md:text-5xl font-light text-yellow-400 mb-1">
                {value}
              </div>
              <div className="text-white/40 text-xs uppercase tracking-wider font-medium">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="relative z-10 flex justify-center pb-10">
        <div className="flex flex-col items-center gap-2 text-white/30">
          <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </div>
    </section>
  );
}
