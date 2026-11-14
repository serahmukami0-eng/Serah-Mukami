import React from 'react';
import { ArrowUp, Shield, QrCode } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onOpenQrModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQrModal }) => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B192C] text-slate-400 py-12 border-t border-slate-800 text-left no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-800">
          
          {/* Brand & Identity */}
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded bg-gradient-to-br from-[#1E3E62] to-[#0B192C] border border-[#D4AF37]/60 flex items-center justify-center text-white font-bold text-xs">
                SM
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Serah Mukami
              </span>
            </div>
            <p className="text-xs text-slate-300">
              {t.footer.studentTitle}
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-300">
            <a href="#home" className="hover:text-white transition-colors">
              {t.nav.home}
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              {t.nav.about}
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              {t.nav.skills}
            </a>
            <a href="#projects" className="hover:text-white transition-colors">
              {t.nav.projects}
            </a>
            <a href="#education" className="hover:text-white transition-colors">
              {t.nav.education}
            </a>
            <a href="#attachment" className="hover:text-white transition-colors">
              {t.nav.attachment}
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              {t.nav.contact}
            </a>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-colors shadow-sm"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#D4AF37]" />
          </button>

        </div>

        {/* Bottom copyright and disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Serah Mukami. {t.footer.rights}</p>
          <div className="flex items-center gap-4 text-[11px] text-slate-400">
            {onOpenQrModal && (
              <button
                type="button"
                onClick={onOpenQrModal}
                className="flex items-center gap-1.5 text-slate-300 hover:text-[#D4AF37] transition-colors font-medium"
              >
                <QrCode className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{t.qr.footerButton}</span>
              </button>
            )}
            <span className="flex items-center gap-1">
              <Shield className="w-3 h-3 text-[#D4AF37]" />
              <span>{t.footer.verifiedBadge}</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
