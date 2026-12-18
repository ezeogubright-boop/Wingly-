import React, { useState } from 'react';
import { ArrowUpRight, Check, Globe, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { DoodleCloud } from './Doodles';

interface FeatureBentoProps {
  onSelectPlan: (plan: 'Standard' | 'Wingly Plus') => void;
}

type CurrencyCode = 'USD' | 'EUR' | 'GBP';

const CURRENCIES: Record<CurrencyCode, { symbol: string; amount: string; rate: string }> = {
  USD: { symbol: '$', amount: '1,206.00', rate: '1.00 USD' },
  EUR: { symbol: '€', amount: '1,114.40', rate: '0.924 EUR' },
  GBP: { symbol: '£', amount: '952.80', rate: '0.790 GBP' },
};

const STEPS = [
  {
    num: '01.',
    title: 'Verify in 3 minutes',
    desc: 'Scan your ID once with biometric confirmation—no branch visits or paperwork.',
  },
  {
    num: '02.',
    title: 'Mint your virtual card',
    desc: 'Generate single-use or multi-currency cards ready for Apple Pay and Google Pay.',
  },
  {
    num: '03.',
    title: 'Tap, split, and travel',
    desc: 'Spend abroad at interbank rates and settle group bills in a single tap.',
  },
];

export const FeatureBento: React.FC<FeatureBentoProps> = ({ onSelectPlan }) => {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [cardTheme, setCardTheme] = useState<'emerald' | 'sky'>('emerald');
  const [recipients, setRecipients] = useState<number>(3);
  const [annualBilling, setAnnualBilling] = useState<boolean>(true);

  const totalBill = 456;
  const perPerson = (totalBill / recipients).toFixed(2);
  const plusPrice = annualBilling ? 7 : 9;

  return (
    <section
      id="how-it-works"
      className="relative bg-gradient-to-b from-[#D6F29C] via-[#EEF8E3] to-[#F7FAF4] pt-10 pb-20 md:pb-28 px-5 md:px-10"
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Continuation Headline visible at bottom of reference mockup */}
        <div className="reveal-up text-center max-w-2xl mx-auto pt-4 pb-14 md:pb-16">
          <h2
            className="font-sans font-semibold text-[#111715] tracking-[-0.03em] leading-[1.08] text-balance"
            style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.25rem)' }}
          >
            Give your money wings for seamless payments
          </h2>
          <p className="mt-4 text-[15.5px] md:text-[16.5px] text-[#35443E] leading-relaxed max-w-xl mx-auto">
            Multi-currency virtual cards, instant friend splits, and live spending power—built
            inside frosted glass controls that move as fast as you do.
          </p>
        </div>

        {/* Asymmetric Glass Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6">
          {/* Card 1 (Wide col-span-2): Virtual Cards & Live Spending Power */}
          <div
            id="cards"
            className="reveal-up lg:col-span-2 glass-tile-light rounded-[28px] p-7 md:p-9 flex flex-col justify-between gap-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="max-w-md">
                <span className="text-[12.5px] font-medium text-[#3A5A4C] tracking-wide">
                  01 / Global Virtual Cards
                </span>
                <h3 className="mt-1.5 text-[24px] md:text-[28px] font-semibold tracking-[-0.025em] text-[#111715] leading-tight">
                  Switch currencies before you land
                </h3>
                <p className="mt-2.5 text-[14.5px] text-[#45564F] leading-relaxed">
                  Hold, convert, and spend in 28 currencies at mid-market exchange rates with
                  instant card freeze controls.
                </p>
              </div>

              {/* Interactive Currency Selector */}
              <div
                role="group"
                aria-label="Select card currency"
                className="inline-flex items-center p-1 rounded-xl bg-[#111715]/[0.06] border border-[#111715]/[0.07] shrink-0 self-start"
              >
                {(['USD', 'EUR', 'GBP'] as CurrencyCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                      currency === code
                        ? 'bg-[#131817] text-[#DCFB63] shadow-sm'
                        : 'text-[#394A43] hover:text-[#111715]'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Glass Card Stage */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-5 items-center">
              <div
                className="sm:col-span-3 relative overflow-hidden rounded-[22px] p-6 text-white min-h-[196px] flex flex-col justify-between border border-white/35 shadow-[0_22px_45px_-14px_rgba(16,45,42,0.38)] transition-all duration-500"
                style={{
                  background:
                    cardTheme === 'emerald'
                      ? 'linear-gradient(135deg, #9EE88B 0%, #2CB994 52%, #114D4C 100%)'
                      : 'linear-gradient(135deg, #3C88CA 0%, #5DB0DC 54%, #B5E68B 100%)',
                }}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-10 w-44 h-44 rounded-full bg-white/25 blur-2xl"
                />
                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-white/90" />
                    <span className="text-[12px] font-medium text-white/90">
                      {currency} Spending Wallet
                    </span>
                  </div>
                  <span className="text-[11.5px] font-medium text-white/85">Virtual Card</span>
                </div>

                <div className="relative my-3">
                  <p className="text-[11.5px] text-white/75">Available power</p>
                  <p className="text-[32px] font-semibold tracking-tight font-mono-tabular leading-none mt-1">
                    {CURRENCIES[currency].symbol}
                    {CURRENCIES[currency].amount}
                  </p>
                </div>

                <div className="relative flex items-center justify-between">
                  <span className="font-mono-tabular text-[13px] tracking-[0.16em] text-white/95">
                    •••• •••• •••• 4441
                  </span>
                  <div className="flex items-center -space-x-2" aria-hidden="true">
                    <span className="w-6 h-6 rounded-full bg-white/75 backdrop-blur-sm" />
                    <span className="w-6 h-6 rounded-full bg-white/40 backdrop-blur-sm" />
                  </div>
                </div>
              </div>

              <div className="sm:col-span-2 flex flex-col gap-3">
                <div className="rounded-2xl bg-white/70 border border-[#111715]/[0.07] p-4">
                  <p className="text-[12px] text-[#4C5E56]">Live conversion rate</p>
                  <p className="mt-1 text-[15px] font-semibold text-[#111715] font-mono-tabular">
                    1 USD = {CURRENCIES[currency].rate}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/70 border border-[#111715]/[0.07] p-4">
                  <p className="text-[12px] text-[#4C5E56] mb-2">Card glass finish</p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCardTheme('emerald')}
                      className={`flex-1 py-1.5 px-2.5 rounded-lg text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        cardTheme === 'emerald'
                          ? 'bg-[#131817] text-[#DCFB63]'
                          : 'bg-[#111715]/[0.05] text-[#35443E] hover:bg-[#111715]/10'
                      }`}
                    >
                      Emerald
                    </button>
                    <button
                      type="button"
                      onClick={() => setCardTheme('sky')}
                      className={`flex-1 py-1.5 px-2.5 rounded-lg text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        cardTheme === 'sky'
                          ? 'bg-[#131817] text-[#DCFB63]'
                          : 'bg-[#111715]/[0.05] text-[#35443E] hover:bg-[#111715]/10'
                      }`}
                    >
                      Skyline
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 (Side col-span-1): 10-Minute Account Onboarding */}
          <div
            className="reveal-up glass-tile-dark rounded-[28px] p-7 md:p-8 text-white flex flex-col justify-between"
            style={{ transitionDelay: '90ms' }}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="text-[12.5px] font-medium text-[#DCFB63]">
                  02 / 10-Minute Setup
                </span>
                <DoodleCloud className="w-10 h-6 opacity-90" />
              </div>
              <h3 className="mt-2 text-[23px] font-semibold tracking-[-0.02em] leading-tight">
                From download to tap in ten minutes
              </h3>
            </div>

            <ol className="mt-7 space-y-5">
              {STEPS.map((step) => (
                <li
                  key={step.num}
                  className="flex items-start gap-3.5 pb-4 border-b border-white/10 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono-tabular text-[13px] font-medium text-[#DCFB63] pt-0.5 shrink-0">
                    {step.num}
                  </span>
                  <div>
                    <p className="text-[14.5px] font-semibold text-white">{step.title}</p>
                    <p className="mt-1 text-[13px] text-white/65 leading-relaxed">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Card 3 (Lower-left col-span-1): Interactive Bill Splitting */}
          <div
            id="split-bills"
            className="reveal-up glass-tile-dark rounded-[28px] p-7 md:p-8 text-white flex flex-col justify-between gap-6"
            style={{ transitionDelay: '120ms' }}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] font-medium text-[#DCFB63]">
                  03 / Group Splits
                </span>
                <Users className="w-4 h-4 text-white/60" />
              </div>
              <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] leading-tight">
                Share bills without awkward reminders
              </h3>
              <p className="mt-2 text-[13.5px] text-white/65 leading-relaxed">
                Select how many friends are splitting the tab and see every share update
                instantly.
              </p>
            </div>

            <div className="rounded-2xl bg-white/[0.06] border border-white/12 p-4">
              <div className="flex items-center justify-between text-[12.5px] text-white/70">
                <span>Dinner & Flight Tab</span>
                <span className="font-mono-tabular text-white font-medium">$456.00</span>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-2">
                <div className="flex items-center -space-x-2">
                  <img
                    src="/src/assets/images/avatar_friend_one_1797588574509.jpg"
                    alt="Maya"
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-[#181C1B]"
                  />
                  <img
                    src="/src/assets/images/avatar_friend_two_1797588573252.jpg"
                    alt="Lucas"
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover ring-2 ring-[#181C1B]"
                  />
                  <span className="w-8 h-8 rounded-full bg-[#DCFB63] text-[#111715] text-[11px] font-bold flex items-center justify-center ring-2 ring-[#181C1B] font-mono-tabular">
                    +{recipients - 2 > 0 ? recipients - 2 : 1}
                  </span>
                </div>

                <div className="flex items-center gap-1 bg-black/30 p-1 rounded-lg">
                  {[2, 3, 4].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setRecipients(count)}
                      className={`px-2.5 py-1 rounded-md text-[12px] font-semibold font-mono-tabular transition-colors cursor-pointer ${
                        recipients === count
                          ? 'bg-[#DCFB63] text-[#111715]'
                          : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {count}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-baseline justify-between">
                <span className="text-[12px] text-white/65">Each person pays</span>
                <span className="text-[22px] font-semibold text-[#DCFB63] font-mono-tabular">
                  ${perPerson}
                </span>
              </div>
            </div>
          </div>

          {/* Card 4 (Lower-right col-span-2): Transparent Pricing */}
          <div
            id="pricing"
            className="reveal-up lg:col-span-2 glass-tile-light rounded-[28px] p-7 md:p-9 flex flex-col justify-between gap-7"
            style={{ transitionDelay: '160ms' }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[12.5px] font-medium text-[#3A5A4C] tracking-wide">
                  04 / Simple Pricing
                </span>
                <h3 className="mt-1.5 text-[24px] md:text-[28px] font-semibold tracking-[-0.025em] text-[#111715]">
                  No hidden FX fees, ever
                </h3>
              </div>

              {/* Billing Cycle Toggle */}
              <div
                role="group"
                aria-label="Billing interval"
                className="inline-flex items-center p-1 rounded-xl bg-[#111715]/[0.06] border border-[#111715]/[0.07] self-start sm:self-auto"
              >
                <button
                  type="button"
                  onClick={() => setAnnualBilling(false)}
                  className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    !annualBilling
                      ? 'bg-[#131817] text-[#DCFB63]'
                      : 'text-[#394A43] hover:text-[#111715]'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setAnnualBilling(true)}
                  className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    annualBilling
                      ? 'bg-[#131817] text-[#DCFB63]'
                      : 'text-[#394A43] hover:text-[#111715]'
                  }`}
                >
                  Annual · Save 22%
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Plan A: Standard */}
              <div className="rounded-2xl bg-white/75 border border-[#111715]/[0.08] p-6 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[16px] font-semibold text-[#111715]">Standard</span>
                    <span className="text-[12px] text-[#45564F]">Personal</span>
                  </div>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-[32px] font-semibold text-[#111715] font-mono-tabular">
                      $0
                    </span>
                    <span className="text-[13px] text-[#4C5E56]">/ month</span>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#35443E]">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#166534] shrink-0" />
                      <span>1 instant virtual card + Apple Pay</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#166534] shrink-0" />
                      <span>Fee-free domestic & split transfers</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#166534] shrink-0" />
                      <span>$1,500 monthly interbank FX allowance</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan('Standard')}
                  className="w-full py-2.5 px-4 rounded-full border border-[#111715]/20 bg-white/80 hover:bg-[#111715] hover:text-white text-[13.5px] font-semibold text-[#111715] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Choose Standard
                </button>
              </div>

              {/* Plan B: Wingly Plus */}
              <div className="rounded-2xl bg-[#131817] text-white p-6 flex flex-col justify-between gap-5 border border-white/10 shadow-[0_18px_36px_-12px_rgba(17,23,21,0.35)]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[16px] font-semibold text-white">Wingly Plus</span>
                    <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#DCFB63]">
                      <Sparkles className="w-3.5 h-3.5" />
                      Popular
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="text-[32px] font-semibold text-[#DCFB63] font-mono-tabular">
                      ${plusPrice}
                    </span>
                    <span className="text-[13px] text-white/65">/ month</span>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/80">
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#DCFB63] shrink-0" />
                      <span>Unlimited disposable virtual cards</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#DCFB63] shrink-0" />
                      <span>Unlimited global FX at 0% markup</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#DCFB63] shrink-0" />
                      <span>Priority travel & purchase protection</span>
                    </li>
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan('Wingly Plus')}
                  className="glass-btn-lime w-full py-2.5 px-4 rounded-full text-[13.5px] font-semibold text-[#111715] inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Start Wingly Plus</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
