import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CreditCard } from 'lucide-react';
import { DoodleBird, DoodleCloud, DoodleWings } from './Doodles';

interface HeroSectionProps {
  onGetStarted: () => void;
  onSelectFeature: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onGetStarted,
  onSelectFeature,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });
  const [cardFrozen, setCardFrozen] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrollY(Math.min(y, 900));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Normalized scroll progress (0 to 1 over the first 700px)
  const p = Math.min(scrollY / 700, 1);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({ rx: -y * 8, ry: x * 10 });
  };

  const resetCardTilt = () => setCardTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative w-full min-h-[100svh] lg:h-[100svh] lg:min-h-[760px] lg:max-h-[1040px] wingly-sky-gradient overflow-hidden flex flex-col justify-between pt-24 pb-8 md:pb-10"
    >
      {/* Atmospheric Edge Clouds */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-[22%] w-[260px] h-[220px] rounded-full bg-white/80 blur-2xl opacity-75"
        style={{
          transform: `translate3d(0, ${p * -45}px, 0)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 top-[26%] w-[180px] h-[150px] rounded-full bg-white/95 blur-lg opacity-85"
        style={{
          transform: `translate3d(0, ${p * -45}px, 0)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -bottom-16 w-[380px] h-[210px] rounded-full bg-white/70 blur-2xl opacity-75"
        style={{
          transform: `translate3d(0, ${p * 30}px, 0)`,
        }}
      />

      {/* Main Hero Canvas Container */}
      <div className="relative flex-1 max-w-[1360px] w-full mx-auto px-5 md:px-10 flex flex-col items-center justify-center">
        {/* Giant Condensed Display Headline */}
        <div className="relative lg:absolute lg:top-[8%] xl:top-[9%] lg:left-1/2 lg:-translate-x-1/2 z-10 text-center select-none pointer-events-none mt-2 lg:mt-0">
          <div
            className="will-change-transform"
            style={{
              transform: `translate3d(0, ${p * -68}px, 0) scale(${1 - p * 0.06})`,
              opacity: Math.max(1 - p * 1.15, 0),
            }}
          >
            <h1
              className="font-display font-bold uppercase text-[#DCFB63] tracking-[-0.015em] leading-[0.88] drop-shadow-[0_6px_28px_rgba(14,48,80,0.22)] text-balance"
              style={{ fontSize: 'clamp(3.35rem, 6.2vw, 5.75rem)' }}
            >
              YOUR FINANCE
              <br />
              FREEDOM
            </h1>
          </div>
        </div>

        {/* Floating Hand-Drawn Sky Doodles */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute left-[17%] lg:left-[21%] top-[18%] lg:top-[17%] z-10 pointer-events-none will-change-transform"
          style={{
            transform: `translate3d(0, ${p * -52}px, 0)`,
          }}
        >
          <DoodleCloud className="w-12 lg:w-14 h-auto animate-float-subtle drop-shadow-[0_4px_10px_rgba(12,35,58,0.14)]" />
        </div>

        <div
          aria-hidden="true"
          className="hidden sm:block absolute right-[20%] lg:right-[23%] bottom-[30%] lg:bottom-[31%] z-30 pointer-events-none will-change-transform"
          style={{
            transform: `translate3d(0, ${p * -34}px, 0)`,
          }}
        >
          <DoodleCloud className="w-11 lg:w-12 h-auto animate-float-subtle drop-shadow-[0_4px_10px_rgba(12,35,58,0.14)]" />
        </div>

        {/* Central Photographic Cloud & Subject Composition */}
        <div
          className="relative lg:absolute lg:inset-0 flex items-center justify-center z-20 pointer-events-none will-change-transform"
          style={{
            transform: `translate3d(0, ${p * -32}px, 0)`,
          }}
        >
          <div className="relative w-full max-w-[680px] lg:max-w-[780px] xl:max-w-[840px] aspect-[16/10] flex items-center justify-center animate-float-slow lg:translate-y-12">
            {/* Cloud & Subject Photo seamlessly masked into the sky */}
            <div
              className="relative z-10 w-full h-full overflow-hidden"
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 68% 66% at 52% 54%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.85) 68%, rgba(0,0,0,0) 92%)',
                maskImage:
                  'radial-gradient(ellipse 68% 66% at 52% 54%, rgba(0,0,0,1) 52%, rgba(0,0,0,0.85) 68%, rgba(0,0,0,0) 92%)',
              }}
            >
              <img
                src="/src/assets/images/hero_cloud_traveler_1797588572846.jpg"
                alt="Young man relaxing on a fluffy white cloud holding a black Wingly bank card"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[54%_45%] scale-[1.06]"
              />
            </div>

            {/* Doodle Angel Wings sprouting beside his shoulders */}
            <DoodleWings className="absolute z-20 w-[135px] sm:w-[165px] lg:w-[185px] h-auto top-[20%] left-[68%] pointer-events-none drop-shadow-[0_8px_16px_rgba(15,35,52,0.18)]" />
          </div>
        </div>

        {/* Left Floating Glass Tiles */}
        <div
          className="relative lg:absolute lg:left-10 lg:bottom-12 z-30 w-full max-w-[340px] lg:max-w-[275px] flex flex-col gap-3 mt-4 lg:mt-0 will-change-transform"
          style={{
            transform: `translate3d(0, ${p * -46}px, 0)`,
          }}
        >
          {/* Tile 1: Open a bank card in 10 minutes */}
          <button
            type="button"
            onClick={() => onSelectFeature('how-it-works')}
            className="glass-tile-dark w-full text-left rounded-[22px] p-4 flex items-center gap-3.5 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DCFB63]"
          >
            <div className="w-11 h-11 rounded-[14px] bg-[#0B4F4A] border border-[#34D399]/25 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform duration-200">
              <CreditCard className="w-5 h-5 text-[#5DF2B6]" />
            </div>
            <div className="min-w-0">
              <p className="text-[13.5px] font-medium text-white leading-snug tracking-[0.005em]">
                Open a bank
                <br />
                card in 10 minutes.
              </p>
            </div>
          </button>

          {/* Tile 2: Share bills with friends */}
          <button
            type="button"
            onClick={() => onSelectFeature('split-bills')}
            className="glass-tile-dark w-full text-left rounded-[22px] p-4 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DCFB63]"
          >
            <p className="text-[13.5px] font-medium text-white leading-tight">
              Share bills with friends
            </p>
            <p className="text-[11.5px] text-white/55 mt-0.5">3 recipients</p>

            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="flex items-center -space-x-2">
                <img
                  src="/src/assets/images/avatar_friend_one_1797588574509.jpg"
                  alt="Friend recipient"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-[#181B1A]"
                />
                <img
                  src="/src/assets/images/avatar_friend_two_1797588573252.jpg"
                  alt="Friend recipient"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-[#181B1A]"
                />
                <span className="w-8 h-8 rounded-full bg-white text-[#141817] text-[11px] font-bold flex items-center justify-center ring-2 ring-[#181B1A] tabular-nums">
                  +1
                </span>
              </div>

              <span className="text-[14px] font-semibold text-[#DCFB63] font-mono-tabular whitespace-nowrap group-hover:translate-x-0.5 transition-transform">
                456 USD
              </span>
            </div>
          </button>
        </div>

        {/* Right Floating Glass Tile: Spending Power + Virtual Card */}
        <div
          className="relative lg:absolute lg:right-10 lg:top-[22%] z-30 w-full max-w-[340px] lg:max-w-[272px] mt-4 lg:mt-0 will-change-transform"
          style={{
            transform: `translate3d(0, ${p * -58}px, 0)`,
          }}
        >
          {/* Perched Doodle Bird */}
          <DoodleBird className="absolute -top-9 left-0 w-14 h-12 z-20 pointer-events-none drop-shadow-[0_4px_10px_rgba(12,35,58,0.16)]" />

          <div
            onPointerMove={handleCardPointerMove}
            onPointerLeave={resetCardTilt}
            className="glass-tile-dark rounded-[24px] p-5 text-white"
            style={{
              transform: `perspective(800px) rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`,
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12.5px] font-medium text-white/80">
                Spending power
              </span>
              <button
                type="button"
                onClick={() => setCardFrozen((prev) => !prev)}
                className={`px-3 py-0.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DCFB63] ${
                  cardFrozen
                    ? 'bg-white/15 text-white/80'
                    : 'bg-[#DCFB63] text-[#111715]'
                }`}
              >
                {cardFrozen ? 'Paused' : 'Active'}
              </button>
            </div>

            <div className="mt-2.5 flex items-baseline gap-1.5">
              <span className="text-[28px] font-semibold tracking-tight text-white tabular-nums leading-none">
                {cardFrozen ? '0' : '1,206'}
              </span>
              <span className="text-[12px] font-medium text-white/65">USD</span>
            </div>

            {/* Embedded Emerald-Lime Glass Virtual Card */}
            <div
              className={`mt-4 relative overflow-hidden rounded-[16px] p-4 h-[132px] flex flex-col justify-between transition-all duration-300 border border-white/25 shadow-[0_14px_28px_rgba(0,0,0,0.28)] ${
                cardFrozen ? 'grayscale opacity-65' : ''
              }`}
              style={{
                background:
                  'linear-gradient(135deg, #A2EA8E 0%, #37BF9A 48%, #155E5D 100%)',
              }}
            >
              {/* Subtle Diagonal Glass Highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-white/20 blur-xl"
              />
              <div className="relative flex items-center justify-between">
                <span className="w-7 h-5 rounded-md bg-white/25 border border-white/30 backdrop-blur-sm" />
                <span className="text-[10.5px] font-medium text-white/90 tracking-wide">
                  Virtual Card
                </span>
              </div>

              <div className="relative flex items-center justify-between">
                <span className="font-mono-tabular text-[12px] tracking-[0.14em] text-white/95">
                  •••• 4441
                </span>
                <div className="flex items-center -space-x-2" aria-hidden="true">
                  <span className="w-5 h-5 rounded-full bg-white/70 backdrop-blur-sm" />
                  <span className="w-5 h-5 rounded-full bg-white/40 backdrop-blur-sm" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Center-Bottom Hero Primary CTA */}
        <div className="relative lg:absolute lg:bottom-8 lg:left-1/2 lg:-translate-x-1/2 z-30 mt-7 lg:mt-0">
          <div
            className="will-change-transform"
            style={{
              transform: `translate3d(0, ${p * -22}px, 0)`,
            }}
          >
            <button
              type="button"
              onClick={onGetStarted}
              className="glass-btn-lime inline-flex items-center gap-4 pl-7 pr-2.5 py-2.5 rounded-full text-[15px] font-semibold text-[#111715] cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111715]"
            >
              <span className="whitespace-nowrap shrink-0">Get started</span>
              <span className="w-9 h-9 rounded-full bg-[#131817] text-[#DCFB63] flex items-center justify-center transition-transform duration-200 group-hover:rotate-45 group-hover:scale-105">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
