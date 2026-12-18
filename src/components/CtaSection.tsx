import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { DoodleCloud, DoodleWings } from './Doodles';

interface CtaSectionProps {
  selectedPlan: 'Standard' | 'Wingly Plus';
  onChangePlan: (plan: 'Standard' | 'Wingly Plus') => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({
  selectedPlan,
  onChangePlan,
}) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address to reserve your card.');
      return;
    }
    setError('');
    setSubmittedEmail(trimmed);
  };

  return (
    <section
      id="contact"
      className="relative py-16 md:py-24 px-5 md:px-10 bg-[#F7FAF4] overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="reveal-up relative rounded-[34px] overflow-hidden p-8 sm:p-12 md:p-16 wingly-sky-gradient shadow-[0_32px_70px_-18px_rgba(22,64,98,0.32)] border border-white/50">
          {/* Refractive Glass Backdrop Orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-16 w-80 h-80 rounded-full bg-[#DCFB63]/45 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 w-96 h-96 rounded-full bg-white/40 blur-3xl"
          />

          {/* Floating Doodle Accents */}
          <DoodleCloud className="hidden md:block absolute top-8 right-12 w-14 h-9 opacity-90 animate-float-subtle pointer-events-none" />
          <DoodleWings className="hidden lg:block absolute -bottom-6 right-10 w-52 h-auto opacity-25 pointer-events-none" />

          {/* Inner Frosted Glass Panel */}
          <div className="relative z-10 glass-tile-dark rounded-[28px] p-7 sm:p-10 md:p-12 max-w-[820px] mx-auto text-white">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-[13px] font-medium text-[#DCFB63]">
                <Sparkles className="w-4 h-4" />
                <span>Ready for lift-off · Selected plan: {selectedPlan}</span>
              </div>

              <div className="inline-flex items-center p-1 rounded-xl bg-white/10 border border-white/15">
                {(['Standard', 'Wingly Plus'] as const).map((plan) => (
                  <button
                    key={plan}
                    type="button"
                    onClick={() => {
                      onChangePlan(plan);
                      setSubmittedEmail(null);
                    }}
                    className={`px-3 py-1 rounded-lg text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      selectedPlan === plan
                        ? 'bg-[#DCFB63] text-[#111715]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {plan}
                  </button>
                ))}
              </div>
            </div>

            <h2
              className="mt-5 font-display font-bold uppercase tracking-[-0.01em] leading-[0.94] text-[#DCFB63] text-balance"
              style={{ fontSize: 'clamp(2.2rem, 4.6vw, 3.6rem)' }}
            >
              OPEN YOUR WINGLY CARD IN 10 MINUTES
            </h2>

            <p className="mt-4 text-[15px] md:text-[16px] text-white/80 leading-relaxed max-w-xl">
              Lock in zero-markup global spending, instant bill splits with friends, and a fresh
              virtual card ready for your mobile wallet.
            </p>

            {submittedEmail ? (
              <div className="mt-8 rounded-2xl bg-white/[0.08] border border-[#DCFB63]/45 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-[#DCFB63] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[15.5px] font-semibold text-white">
                      Your {selectedPlan} invite is on its way
                    </p>
                    <p className="mt-1 text-[13.5px] text-white/75">
                      We reserved virtual card <span className="font-mono-tabular text-[#DCFB63]">•••• 4441</span> for{' '}
                      <span className="text-white font-medium">{submittedEmail}</span>.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedEmail(null);
                    setEmail('');
                  }}
                  className="glass-btn-outline px-4 py-2 rounded-full text-[12.5px] font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Use another email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <label htmlFor="wingly-cta-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="wingly-cta-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your email address"
                    className="flex-1 h-[52px] px-5 rounded-full bg-white/10 backdrop-blur-md border border-white/25 text-white placeholder:text-white/55 text-[14.5px] focus:outline-none focus:border-[#DCFB63] focus:bg-white/15 transition-colors"
                  />
                  <button
                    type="submit"
                    className="glass-btn-lime h-[52px] inline-flex items-center justify-center gap-3.5 pl-6 pr-2.5 rounded-full text-[14.5px] font-semibold text-[#111715] cursor-pointer group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Claim your card</span>
                    <span className="w-8 h-8 rounded-full bg-[#131817] text-[#DCFB63] flex items-center justify-center transition-transform duration-200 group-hover:rotate-45">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </button>
                </div>
                {error && (
                  <p role="alert" className="mt-2.5 text-[13px] text-[#FDE047] font-medium pl-2">
                    {error}
                  </p>
                )}
              </form>
            )}

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-white/60">
              <span>256-bit encrypted onboarding</span>
              <span aria-hidden="true">·</span>
              <span>Apple Pay & Google Pay ready</span>
              <span aria-hidden="true">·</span>
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
