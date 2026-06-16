import React, { useState, useEffect, useRef } from 'react';
import { Smile, Wrench, AlertCircle, Sparkles } from 'lucide-react';

const scenarios = [
  {
    icon: Smile,
    iconColor: 'text-yellow-600',
    iconBg: 'bg-yellow-50',
    tag: 'Smile Makeover',
    tagColor: 'bg-yellow-100 text-yellow-700',
    patient: 'Sarah M.',
    avatar: '👩',
    time: '11:32 PM',
    conversation: [
      { sender: 'user', text: "Hi! I've always been self-conscious about my smile. My teeth are stained and a bit uneven. Is there something Dr. Perrone can do?" },
      { sender: 'ai', text: "Hi Sarah! You've come to the right place 😊 Dr. Perrone specializes in complete smile transformations using porcelain veneers, whitening, and custom treatment plans.\n\nMany patients see dramatic results in just 2–3 visits. Would you like to book a complimentary smile design consultation?" },
      { sender: 'user', text: "Yes, I'd love that! What does it involve?" },
      { sender: 'ai', text: "During your consultation, Dr. Perrone takes photos of your smile and uses digital imaging to show you a preview of your results before any treatment begins.\n\nShall I get your details so we can get you scheduled? 📅" },
    ],
  },
  {
    icon: Wrench,
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-50',
    tag: 'Dental Implants',
    tagColor: 'bg-blue-100 text-blue-700',
    patient: 'James T.',
    avatar: '👨',
    time: '7:14 AM',
    conversation: [
      { sender: 'user', text: "I'm missing a back molar. My dentist mentioned implants but I want to understand the process and cost before committing." },
      { sender: 'ai', text: "Great questions, James! Dental implants are Dr. Perrone's speciality — they look and feel just like natural teeth and can last a lifetime with proper care.\n\nThe process involves a consultation, implant placement, and a custom crown. Most patients are surprised by how comfortable it is.\n\nFinancing is available — would you like to book a free implant consultation?" },
      { sender: 'user', text: "Yes, what are the next steps?" },
      { sender: 'ai', text: "I'll get you booked right now! Just a few quick questions — what's your name and best number to reach you? 😊" },
    ],
  },
  {
    icon: AlertCircle,
    iconColor: 'text-red-500',
    iconBg: 'bg-red-50',
    tag: '🚨 Dental Emergency',
    tagColor: 'bg-red-100 text-red-700',
    patient: 'Maria L.',
    avatar: '👩‍🦱',
    time: '2:47 AM',
    conversation: [
      { sender: 'user', text: "I broke a tooth on something I was eating. It's 3am and I'm in a lot of pain. What do I do?" },
      { sender: 'ai', text: "Oh no, I'm so sorry to hear that! 😟 Please call our emergency line first thing at **702-458-2929** — Dr. Perrone's team often has same-day emergency slots.\n\nIn the meantime: rinse with warm salt water, avoid hard foods, and take OTC pain relief if needed.\n\nCan I take your name and number so the team can reach you as a priority when they open?" },
      { sender: 'user', text: "Yes please, my name is Maria" },
      { sender: 'ai', text: "Thank you Maria 💛 I've flagged your message as urgent. What's the best phone number to reach you? The team will call you first thing." },
    ],
  },
  {
    icon: Sparkles,
    iconColor: 'text-purple-600',
    iconBg: 'bg-purple-50',
    tag: 'Botox / TMJ',
    tagColor: 'bg-purple-100 text-purple-700',
    patient: 'Rebecca K.',
    avatar: '👩‍🦰',
    time: '4:20 PM',
    conversation: [
      { sender: 'user', text: "I heard Dr. Perrone offers Botox for jaw pain? I grind my teeth and get terrible headaches. Is that something you do?" },
      { sender: 'ai', text: "Yes! Dr. Perrone is one of a small number of dentists in Henderson offering Botox specifically for TMJ and jaw grinding (bruxism). 💉\n\nBotox relaxes the overactive jaw muscles, which can dramatically reduce headaches, jaw pain, and tooth wear. Many patients see results within 1–2 weeks.\n\nWould you like to schedule a TMJ/Botox evaluation?" },
      { sender: 'user', text: "Absolutely. How soon can I get in?" },
      { sender: 'ai', text: "We typically have appointments available within the week! Let me get your details so we can check the schedule — what's your name? 😊" },
    ],
  },
];

function ConversationPreview({ conversation }) {
  return (
    <div className="space-y-3">
      {conversation.map((msg, i) => (
        <div
          key={i}
          className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
        >
          <div
            className={`rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed max-w-[85%] ${
              msg.sender === 'ai'
                ? 'bg-white border border-gray-100 text-gray-700 rounded-tl-sm shadow-sm'
                : 'bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-tr-sm'
            }`}
          >
            {msg.text.split('\n').map((line, j) => (
              <p key={j} className={j > 0 ? 'mt-1' : ''}>
                {line.replace(/\*\*(.*?)\*\*/g, '$1')}
              </p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Scenarios() {
  const [activeIndex, setActiveIndex] = useState(0);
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

  const active = scenarios[activeIndex];
  const Icon = active.icon;

  return (
    <section ref={sectionRef} className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14 reveal">
          <p className="section-label text-yellow-400">Real Conversations</p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-white mb-4">
            Example Patient Scenarios
          </h2>
          <div className="gold-divider" />
          <p className="text-white/50 max-w-xl mx-auto text-lg font-light">
            See how Aria handles different types of patient enquiries — instantly, warmly, and professionally.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6 reveal">
          {/* Scenario selector (sidebar) */}
          <div className="lg:col-span-2 space-y-3">
            {scenarios.map(({ icon: ScenIcon, tag, tagColor, patient, avatar, time, iconBg, iconColor }, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`w-full text-left rounded-2xl p-4 border transition-all duration-300 flex items-center gap-4 ${
                  activeIndex === i
                    ? 'bg-white border-yellow-400/50 shadow-lg'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl ${activeIndex === i ? iconBg : 'bg-white/5'} flex items-center justify-center flex-shrink-0`}>
                  <ScenIcon size={18} className={activeIndex === i ? iconColor : 'text-white/50'} />
                </div>
                <div className="flex-1 min-w-0">
                  <span className={`text-xs font-semibold rounded-full px-2 py-0.5 ${activeIndex === i ? tagColor : 'bg-white/10 text-white/50'}`}>
                    {tag}
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-sm font-medium ${activeIndex === i ? 'text-slate-800' : 'text-white/70'}`}>
                      {avatar} {patient}
                    </span>
                    <span className={`text-xs ${activeIndex === i ? 'text-gray-400' : 'text-white/30'}`}>{time}</span>
                  </div>
                </div>
                {activeIndex === i && (
                  <div className="w-1.5 h-8 bg-yellow-500 rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Conversation display */}
          <div className="lg:col-span-3 bg-gray-50 rounded-3xl overflow-hidden shadow-xl border border-gray-100">
            {/* Chat header */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-5 py-4 flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full ${active.iconBg} flex items-center justify-center`}>
                <Icon size={18} className={active.iconColor} />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{active.patient}</p>
                <span className={`text-xs rounded-full px-2 py-0.5 ${active.tagColor}`}>
                  {active.tag}
                </span>
              </div>
              <div className="ml-auto text-white/40 text-xs">{active.time}</div>
            </div>

            {/* Messages */}
            <div className="p-5 space-y-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center">
                  <Sparkles size={12} className="text-white" />
                </div>
                <span className="text-xs text-gray-500 font-medium">Aria · AI Receptionist · Online</span>
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
              </div>
              <ConversationPreview conversation={active.conversation} />
            </div>

            {/* Footer badge */}
            <div className="px-5 pb-5">
              <div className="bg-white rounded-xl border border-gray-100 px-4 py-3 flex items-center gap-2 shadow-sm">
                <span className="text-green-500 text-sm">✅</span>
                <p className="text-xs text-gray-600">
                  <span className="font-semibold">Lead captured automatically.</span> Dr. Perrone's team notified within 90 seconds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
