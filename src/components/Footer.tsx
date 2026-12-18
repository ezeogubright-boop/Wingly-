import React from 'react';
import { WinglyLogoMark } from './Doodles';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111615] text-white border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 flex flex-col justify-between gap-5">
            <div>
              <a
                href="#top"
                className="inline-flex items-center gap-2.5 text-white whitespace-nowrap"
              >
                <WinglyLogoMark className="w-7 h-5" />
                <span className="text-[22px] font-bold tracking-[-0.03em]">wingly</span>
              </a>
              <p className="mt-3.5 text-[14px] text-white/65 leading-relaxed max-w-xs">
                Borderless virtual cards, real-time bill splitting, and effortless travel spending
                built for modern life.
              </p>
            </div>

            <div className="text-[13px] text-white/60">
              <span>Questions? </span>
              <a
                href="mailto:support@wingly.finance"
                className="text-[#DCFB63] hover:underline font-medium"
              >
                support@wingly.finance
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-[13.5px]">
            <div>
              <h3 className="font-semibold text-white mb-3.5">Product</h3>
              <ul className="space-y-2.5 text-white/65">
                <li>
                  <a href="#how-it-works" className="hover:text-white transition-colors">
                    How it works
                  </a>
                </li>
                <li>
                  <a href="#cards" className="hover:text-white transition-colors">
                    Virtual cards
                  </a>
                </li>
                <li>
                  <a href="#split-bills" className="hover:text-white transition-colors">
                    Share bills
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-3.5">Company</h3>
              <ul className="space-y-2.5 text-white/65">
                <li>
                  <a href="#top" className="hover:text-white transition-colors">
                    About Wingly
                  </a>
                </li>
                <li>
                  <a href="#cards" className="hover:text-white transition-colors">
                    Security
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Support
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-3.5">Legal</h3>
              <ul className="space-y-2.5 text-white/65">
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    Cardholder Agreement
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-white/45">
          <p>© 2026 Wingly Financial Technologies Inc. All rights reserved.</p>
          <p>Virtual cards issued in partnership with licensed banking institutions.</p>
        </div>
      </div>
    </footer>
  );
};
