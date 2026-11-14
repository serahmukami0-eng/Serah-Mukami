import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { 
  X, 
  Download, 
  Copy, 
  Check, 
  Share2, 
  ExternalLink, 
  Printer, 
  QrCode, 
  Sparkles, 
  Smartphone, 
  Briefcase, 
  Mail, 
  GraduationCap, 
  MapPin,
  RefreshCw
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PERSONAL_INFO } from '../data/portfolioData';

interface QrModalProps {
  isOpen: boolean;
  onClose: () => void;
  profileImage?: string;
}

export const QrModal: React.FC<QrModalProps> = ({ isOpen, onClose, profileImage }) => {
  const { language, t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const badgeCanvasRef = useRef<HTMLCanvasElement>(null);

  const [activeTab, setActiveTab] = useState<'qr' | 'badge'>('qr');
  const [selectedSection, setSelectedSection] = useState<string>('home');
  const [useCustomUrl, setUseCustomUrl] = useState<boolean>(false);
  const [customUrl, setCustomUrl] = useState<string>('');
  const [colorTheme, setColorTheme] = useState<'navyGold' | 'highContrast' | 'kabarakBlue'>('navyGold');
  const [copied, setCopied] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // Compute the current base URL
  const getBaseUrl = () => {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}${window.location.pathname}`;
    }
    return 'https://ais-pre-djyxmfysupienexpvd4wtb-291555637079.europe-west2.run.app';
  };

  // Compute the effective URL to encode
  const getComputedUrl = () => {
    if (useCustomUrl && customUrl.trim()) {
      return customUrl.trim();
    }
    const base = getBaseUrl();
    const hash = selectedSection === 'home' ? '' : `#${selectedSection}`;
    return `${base}${hash}`;
  };

  const computedUrl = getComputedUrl();

  // Generate QR Code onto canvas
  useEffect(() => {
    if (!isOpen) return;

    const renderQr = async () => {
      setIsGenerating(true);
      try {
        let darkColor = '#0B192C';
        let lightColor = '#FFFFFF';

        if (colorTheme === 'highContrast') {
          darkColor = '#000000';
          lightColor = '#FFFFFF';
        } else if (colorTheme === 'kabarakBlue') {
          darkColor = '#1E3E62';
          lightColor = '#FFFFFF';
        }

        const qrOptions: QRCode.QRCodeToDataURLOptions = {
          errorCorrectionLevel: 'H',
          margin: 2,
          color: {
            dark: darkColor,
            light: lightColor,
          },
          width: 320,
        };

        // Render main canvas
        if (canvasRef.current) {
          await QRCode.toCanvas(canvasRef.current, computedUrl, qrOptions);

          // Draw an elegant center badge/monogram onto the canvas
          const canvas = canvasRef.current;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            const centerX = canvas.width / 2;
            const centerY = canvas.height / 2;
            const radius = 26;

            // White background circle with subtle shadow
            ctx.save();
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, 0, Math.PI * 2, false);
            ctx.fillStyle = '#FFFFFF';
            ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
            ctx.shadowBlur = 6;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 2;
            ctx.fill();

            // Gold/Navy accent border
            ctx.lineWidth = 3;
            ctx.strokeStyle = colorTheme === 'highContrast' ? '#000000' : '#D4AF37';
            ctx.stroke();
            ctx.restore();

            // Monogram text "SM"
            ctx.save();
            ctx.font = 'bold 15px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            ctx.fillStyle = '#0B192C';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('SM', centerX, centerY + 1);
            ctx.restore();
          }
        }

        // Also render badge canvas if present
        if (badgeCanvasRef.current) {
          await QRCode.toCanvas(badgeCanvasRef.current, computedUrl, {
            ...qrOptions,
            width: 200,
          });
          const bCanvas = badgeCanvasRef.current;
          const bCtx = bCanvas.getContext('2d');
          if (bCtx) {
            const bCenterX = bCanvas.width / 2;
            const bCenterY = bCanvas.height / 2;
            const bRadius = 18;

            bCtx.save();
            bCtx.beginPath();
            bCtx.arc(bCenterX, bCenterY, bRadius, 0, Math.PI * 2, false);
            bCtx.fillStyle = '#FFFFFF';
            bCtx.shadowColor = 'rgba(0,0,0,0.15)';
            bCtx.shadowBlur = 4;
            bCtx.fill();
            bCtx.lineWidth = 2.5;
            bCtx.strokeStyle = '#D4AF37';
            bCtx.stroke();

            bCtx.font = 'bold 11px sans-serif';
            bCtx.fillStyle = '#0B192C';
            bCtx.textAlign = 'center';
            bCtx.textBaseline = 'middle';
            bCtx.fillText('SM', bCenterX, bCenterY + 1);
            bCtx.restore();
          }
        }
      } catch (err) {
        console.error('Error generating QR code:', err);
      } finally {
        setIsGenerating(false);
      }
    };

    renderQr();
  }, [isOpen, computedUrl, colorTheme, activeTab]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Download QR Code as PNG file
  const handleDownloadQr = () => {
    const canvas = activeTab === 'badge' ? (badgeCanvasRef.current || canvasRef.current) : canvasRef.current;
    if (!canvas) return;

    try {
      const dataUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = dataUrl;
      const sectionSuffix = selectedSection === 'home' ? '' : `-${selectedSection}`;
      downloadLink.download = `serah-mukami-portfolio-qr${sectionSuffix}.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    } catch (err) {
      console.error('Failed to download QR code image', err);
    }
  };

  // Copy link to clipboard
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(computedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy URL', err);
    }
  };

  // Native share dialog
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Serah Mukami — Business Information Technology Portfolio',
          text: 'Explore Serah Mukami\'s DBIT portfolio, practical projects, and 2027 attachment readiness from Kabarak University.',
          url: computedUrl,
        });
      } catch {
        // User cancelled or share failed
      }
    } else {
      handleCopyLink();
    }
  };

  const handlePrintBadge = () => {
    window.print();
  };

  return (
    <div 
      id="qr-printable-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 print:p-0 print:bg-white print:static"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      <div 
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-auto transition-all animate-in fade-in zoom-in-95 duration-200 print:shadow-none print:border-none print:max-w-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="px-6 py-5 bg-[#0B192C] text-white flex items-center justify-between border-b border-slate-800 shrink-0 no-print">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1E3E62] border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] shadow-inner">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <h2 id="qr-modal-title" className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                <span>{t.qr.modalTitle}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40">
                  Live
                </span>
              </h2>
              <p className="text-xs text-slate-300">
                {t.qr.modalSubtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher: QR Code vs Recruiter Networking Card */}
        <div className="px-6 pt-4 pb-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 no-print">
          <div className="inline-flex p-1 bg-slate-200/80 rounded-xl text-xs font-semibold">
            <button
              type="button"
              onClick={() => setActiveTab('qr')}
              className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'qr'
                  ? 'bg-white text-[#0B192C] shadow-sm font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <QrCode className="w-3.5 h-3.5 text-[#C59B27]" />
              <span>{t.qr.tabQr}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('badge')}
              className={`px-3.5 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'badge'
                  ? 'bg-white text-[#0B192C] shadow-sm font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 text-[#C59B27]" />
              <span>{t.qr.tabBadge}</span>
            </button>
          </div>

          <span className="text-[11px] text-slate-500 hidden sm:flex items-center gap-1">
            <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
            <span>Ready to scan</span>
          </span>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto max-h-[75vh] space-y-6">
          
          {/* TAB 1: Direct QR Code with Target Section Selector & Styling */}
          {activeTab === 'qr' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Left Column: QR Code Display Card */}
              <div className="md:col-span-6 flex flex-col items-center justify-center">
                <div className="p-4 sm:p-5 rounded-2xl bg-white border-2 border-slate-200 shadow-xl relative group flex flex-col items-center">
                  
                  {/* Subtle top badge */}
                  <div className="flex items-center justify-between w-full pb-2 mb-2 border-b border-slate-100 text-[11px] text-slate-500 font-medium">
                    <span className="flex items-center gap-1 text-[#0B192C] font-bold">
                      <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                      Serah Mukami · DBIT
                    </span>
                    <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">
                      {language === 'en' ? 'Verified' : 'Imethibitishwa'}
                    </span>
                  </div>

                  {/* Canvas QR Code */}
                  <div className="relative p-2 bg-white rounded-xl shadow-inner border border-slate-100 flex items-center justify-center">
                    <canvas 
                      ref={canvasRef} 
                      className="w-56 h-56 sm:w-64 sm:h-64 object-contain rounded-lg"
                    />
                    {isGenerating && (
                      <div className="absolute inset-0 bg-white/70 backdrop-blur-xs flex items-center justify-center">
                        <RefreshCw className="w-6 h-6 animate-spin text-[#0B192C]" />
                      </div>
                    )}
                  </div>

                  {/* Scan Instructions Caption */}
                  <p className="mt-3 text-center text-xs text-slate-600 max-w-xs leading-relaxed">
                    {t.qr.scanInstructions}
                  </p>
                </div>
              </div>

              {/* Right Column: Destination Section Controls & Style Options */}
              <div className="md:col-span-6 space-y-4 text-left">
                
                {/* Destination Dropdown / Quick Links */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {t.qr.destinationLabel}
                  </label>
                  <select
                    value={selectedSection}
                    disabled={useCustomUrl}
                    onChange={(e) => setSelectedSection(e.target.value)}
                    className="w-full text-xs sm:text-sm font-medium bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent disabled:opacity-50"
                  >
                    <option value="home">{t.qr.destinations.home}</option>
                    <option value="attachment">{t.qr.destinations.attachment}</option>
                    <option value="projects">{t.qr.destinations.projects}</option>
                    <option value="skills">{t.qr.destinations.skills}</option>
                    <option value="cv">{t.qr.destinations.cv}</option>
                    <option value="contact">{t.qr.destinations.contact}</option>
                  </select>
                </div>

                {/* Custom URL Option */}
                <div className="space-y-2 pt-1 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-700 cursor-pointer flex items-center gap-2">
                      <input 
                        type="checkbox"
                        checked={useCustomUrl}
                        onChange={(e) => setUseCustomUrl(e.target.checked)}
                        className="rounded border-slate-300 text-[#0B192C] focus:ring-[#D4AF37] w-4 h-4 cursor-pointer"
                      />
                      <span>{t.qr.customUrlToggle}</span>
                    </label>
                  </div>
                  {useCustomUrl && (
                    <input
                      type="url"
                      value={customUrl}
                      onChange={(e) => setCustomUrl(e.target.value)}
                      placeholder={t.qr.customUrlPlaceholder}
                      className="w-full text-xs font-mono bg-white border border-slate-300 rounded-xl px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                    />
                  )}
                </div>

                {/* Color Styling */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {t.qr.colorThemeLabel}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setColorTheme('navyGold')}
                      className={`px-2 py-2 rounded-xl text-xs font-medium border text-center transition-all flex flex-col items-center gap-1 ${
                        colorTheme === 'navyGold'
                          ? 'border-[#D4AF37] bg-[#0B192C]/5 font-bold text-[#0B192C]'
                          : 'border-slate-200 hover:border-slate-300 text-slate-600'
                      }`}
                    >
                      <div className="w-4 h-4 rounded-full bg-[#0B192C] border border-[#D4AF37]" />
                      <span className="text-[11px] leading-tight">{t.qr.colors.navyGold}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setColorTheme('highContrast')}
                      className={`px-2 py-2 rounded-xl text-xs font-medium border text-center transition-all flex flex-col items-center gap-1 ${
                        colorTheme === 'highContrast'
                          ? 'border-slate-900 bg-slate-100 font-bold text-slate-900'
                          : 'border-slate-200 hover:border-slate-300 text-slate-600'
                      }`}
                    >
                      <div className="w-4 h-4 rounded-full bg-black border border-slate-400" />
                      <span className="text-[11px] leading-tight">{t.qr.colors.highContrast}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setColorTheme('kabarakBlue')}
                      className={`px-2 py-2 rounded-xl text-xs font-medium border text-center transition-all flex flex-col items-center gap-1 ${
                        colorTheme === 'kabarakBlue'
                          ? 'border-[#1E3E62] bg-[#1E3E62]/10 font-bold text-[#1E3E62]'
                          : 'border-slate-200 hover:border-slate-300 text-slate-600'
                      }`}
                    >
                      <div className="w-4 h-4 rounded-full bg-[#1E3E62]" />
                      <span className="text-[11px] leading-tight">{t.qr.colors.kabarakBlue}</span>
                    </button>
                  </div>
                </div>

                {/* Encoded URL Preview Bar */}
                <div className="p-3 bg-slate-100 rounded-xl border border-slate-200/80 text-xs">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
                    Encoded Link:
                  </span>
                  <div className="font-mono text-slate-700 truncate select-all text-[11px]">
                    {computedUrl}
                  </div>
                </div>

                {/* Recruiter Tip */}
                <div className="text-[11px] text-slate-500 bg-amber-50/80 border border-amber-200/60 p-2.5 rounded-xl leading-relaxed">
                  💡 <span className="font-medium text-amber-900">{t.qr.recruiterTip}</span>
                </div>

              </div>
            </div>
          )}

          {/* TAB 2: Printable Recruiter Networking Badge */}
          {activeTab === 'badge' && (
            <div className="space-y-4">
              <div 
                id="recruiter-badge-card" 
                className="max-w-xl mx-auto rounded-3xl bg-gradient-to-br from-[#0B192C] via-[#11243B] to-[#1E3E62] text-white p-6 sm:p-8 shadow-2xl border-2 border-[#D4AF37]/40 relative overflow-hidden"
              >
                {/* Decorative background accent */}
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-56 h-56 rounded-full bg-[#D4AF37]/10 blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-56 h-56 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

                <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  
                  {/* Left Column: Candidate Info */}
                  <div className="sm:col-span-7 space-y-4 text-left">
                    <div className="flex items-center gap-3">
                      {profileImage ? (
                        <img 
                          src={profileImage} 
                          alt="Serah Mukami" 
                          className="w-14 h-14 rounded-2xl object-cover border-2 border-[#D4AF37] shadow-md"
                        />
                      ) : (
                        <div className="w-14 h-14 rounded-2xl bg-[#D4AF37] text-[#0B192C] font-extrabold text-xl flex items-center justify-center shadow-md">
                          SM
                        </div>
                      )}
                      <div>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37] block">
                          Candidate Profile
                        </span>
                        <h3 className="text-xl font-extrabold text-white tracking-tight">
                          {t.qr.badgeTitle}
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-1 text-xs text-slate-300">
                      <p className="font-semibold text-slate-100 flex items-center gap-1.5">
                        <GraduationCap className="w-4 h-4 text-[#D4AF37] shrink-0" />
                        <span>Diploma in Business IT (DBIT)</span>
                      </p>
                      <p className="flex items-center gap-1.5 text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] ml-1 mr-1" />
                        <span>Kabarak University, Kenya</span>
                      </p>
                      <p className="flex items-center gap-1.5 text-slate-300">
                        <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>{PERSONAL_INFO.email}</span>
                      </p>
                      <p className="flex items-center gap-1.5 text-slate-300">
                        <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>Nakuru / Nairobi, Kenya</span>
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-700/60">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>2027 Industrial Attachment</span>
                      </span>
                    </div>
                  </div>

                  {/* Right Column: QR Code on Badge */}
                  <div className="sm:col-span-5 flex flex-col items-center justify-center text-center">
                    <div className="p-3 bg-white rounded-2xl shadow-xl border border-slate-100 inline-block">
                      <canvas 
                        ref={badgeCanvasRef} 
                        className="w-36 h-36 sm:w-40 sm:h-40 object-contain rounded-lg"
                      />
                    </div>
                    <span className="text-[11px] text-slate-300 font-medium mt-2 max-w-[180px] leading-tight">
                      {t.qr.badgeScanHint}
                    </span>
                  </div>

                </div>

                {/* Badge Bottom Footer */}
                <div className="mt-5 pt-3 border-t border-slate-700/50 flex items-center justify-between text-[11px] text-slate-400">
                  <span>{t.qr.badgeFooter}</span>
                  <span className="font-bold text-[#D4AF37]">kabarak.ac.ke</span>
                </div>
              </div>

              {/* Action for Badge */}
              <div className="flex justify-center pt-2 no-print">
                <button
                  type="button"
                  onClick={handlePrintBadge}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs text-[#0B192C] bg-[#D4AF37] hover:bg-[#C59B27] shadow-md transition-all"
                >
                  <Printer className="w-4 h-4" />
                  <span>{t.qr.printBadge}</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Action Buttons Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0 no-print">
          <div className="flex items-center gap-2">
            <a
              href={computedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-colors shadow-xs"
            >
              <span>{t.qr.openLink}</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-all shadow-xs"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-700 font-bold">{t.qr.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-slate-600" />
                  <span>{t.qr.copyLink}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-all shadow-xs"
            >
              <Share2 className="w-4 h-4 text-slate-600" />
              <span>{t.qr.shareLink}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadQr}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#0B192C] hover:bg-[#1E3E62] rounded-xl transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
            >
              <Download className="w-4 h-4 text-[#D4AF37]" />
              <span>{t.qr.downloadQr}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
