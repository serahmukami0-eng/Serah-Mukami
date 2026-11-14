import React, { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Download, Eye, Upload, CheckCircle2, Printer, QrCode } from 'lucide-react';

interface CvSectionProps {
  onOpenCvModal: () => void;
  onOpenQrModal?: () => void;
  customCvUrl?: string;
  onUploadCv?: (file: File) => void;
}

export const CvSection: React.FC<CvSectionProps> = ({
  onOpenCvModal,
  onOpenQrModal,
  customCvUrl,
  onUploadCv,
}) => {
  const { language, t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDownloadClick = () => {
    onOpenCvModal();
  };

  return (
    <section id="cv" className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 text-left">
          <p className="text-xs font-bold tracking-widest text-[#C59B27] uppercase mb-2">
            {t.cv.subtitle}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B192C] tracking-tight">
            {t.cv.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {t.cv.description}
          </p>
          <div className="h-1 w-16 bg-[#D4AF37] mt-3 rounded-full" />
        </div>

        {/* Central CV Card Banner */}
        <div className="rounded-3xl bg-white border border-slate-200 shadow-md p-6 sm:p-10 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Visual CV Mockup Preview */}
            <div className="lg:col-span-5 flex justify-center">
              <div 
                onClick={onOpenCvModal}
                className="w-full max-w-sm rounded-2xl bg-white border-2 border-slate-200 shadow-xl p-5 hover:border-[#D4AF37] transition-all cursor-pointer group relative"
              >
                {/* Simulated Document Preview */}
                <div className="space-y-3.5 opacity-90 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center justify-between border-b-2 border-[#0B192C] pb-3">
                    <div>
                      <p className="text-base font-extrabold text-[#0B192C]">SERAH MUKAMI</p>
                      <p className="text-[10px] text-[#C59B27] font-semibold">DBIT · Kabarak University</p>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">2026/2027</span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="h-2 bg-slate-200 rounded w-1/3" />
                    <div className="h-2 bg-slate-100 rounded w-full" />
                    <div className="h-2 bg-slate-100 rounded w-5/6" />
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <div className="h-2 bg-slate-200 rounded w-1/4" />
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="h-4 bg-slate-100 rounded" />
                      <div className="h-4 bg-slate-100 rounded" />
                      <div className="h-4 bg-slate-100 rounded" />
                      <div className="h-4 bg-slate-100 rounded" />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span>Curriculum Vitae</span>
                    <span className="text-emerald-700 font-bold">{language === 'en' ? 'Open for 2027' : 'Wazi kwa 2027'}</span>
                  </div>
                </div>

                {/* Hover overlay button */}
                <div className="absolute inset-0 bg-[#0B192C]/40 backdrop-blur-[2px] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-2 rounded-xl bg-white text-[#0B192C] text-xs font-bold shadow-lg flex items-center gap-1.5">
                    <Eye className="w-4 h-4 text-[#C59B27]" />
                    <span>{t.cv.previewBtn}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Download & Action Info */}
            <div className="lg:col-span-7 space-y-6">
              
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  {t.cv.subHeader}
                </span>
                <h3 className="text-2xl font-extrabold text-[#0B192C] mt-1">
                  {t.cv.previewTitle}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {t.cv.previewSub}
                </p>
              </div>

              {/* Status Indicator */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                <div className="flex items-center gap-2 font-bold text-[#0B192C]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{t.cv.statusBadge}</span>
                </div>
                <p className="text-slate-500 text-[11px]">
                  {t.cv.statusText}
                </p>
              </div>

              {/* Buttons Area */}
              <div className="flex flex-wrap items-center gap-4 no-print">
                <button
                  onClick={handleDownloadClick}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-[#0B192C] bg-[#D4AF37] hover:bg-[#C59B27] transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                >
                  <Download className="w-4 h-4" />
                  <span>{t.cv.downloadBtn}</span>
                </button>

                <button
                  onClick={onOpenCvModal}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-colors"
                >
                  <Eye className="w-4 h-4 text-[#0B192C]" />
                  <span>{t.cv.previewBtn}</span>
                </button>

                <button
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 transition-colors shadow-sm"
                  title="Print or export entire portfolio to PDF"
                >
                  <Printer className="w-4 h-4 text-[#D4AF37]" />
                  <span>{t.cv.exportPdfBtn}</span>
                </button>

                {onOpenQrModal && (
                  <button
                    onClick={onOpenQrModal}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-[#0B192C] bg-white hover:bg-slate-50 border border-[#D4AF37]/60 hover:border-[#D4AF37] transition-all shadow-sm"
                    title={language === 'en' ? 'Show portfolio QR Code' : 'Onyesha msimbo wa QR wa wasifu'}
                  >
                    <QrCode className="w-4 h-4 text-[#D4AF37]" />
                    <span>{t.qr.cvButton}</span>
                  </button>
                )}
              </div>

              {/* Secondary Option: Attach or update custom PDF CV */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 no-print">
                <span>{t.cv.replacePrompt}</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file && onUploadCv) {
                      onUploadCv(file);
                    }
                  }}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1 font-semibold text-[#0B192C] hover:text-[#C59B27] hover:underline"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{customCvUrl ? (language === 'en' ? 'Replace PDF CV' : 'Badilisha PDF ya CV') : t.cv.uploadPdfBtn}</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
