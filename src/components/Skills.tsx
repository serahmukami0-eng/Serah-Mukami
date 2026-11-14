import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useSearch } from '../context/SearchContext';
import { 
  FileText, 
  Table, 
  Presentation, 
  Database, 
  Monitor, 
  Code2, 
  Layers, 
  Terminal, 
  Globe, 
  Network, 
  BarChart3, 
  Cpu,
  CheckCircle,
  Briefcase,
  Search,
  X
} from 'lucide-react';

export const Skills: React.FC = () => {
  const { t } = useLanguage();
  const { 
    searchQuery, 
    clearSearch, 
    isSearching, 
    matchedSkillsGroups, 
    totalSkillsMatches 
  } = useSearch();

  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState<number>(0);

  // Categories list with "All" as first option
  const categoryFilters = [
    { id: 0, label: t.skills.allTab },
    ...t.skills.categories.map((c, idx) => ({ id: idx + 1, label: c.category }))
  ];

  // Helper to map skill names to appropriate icons
  const getSkillIcon = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('word')) return <FileText className="w-5 h-5 text-blue-600" />;
    if (n.includes('excel')) return <Table className="w-5 h-5 text-emerald-600" />;
    if (n.includes('powerpoint')) return <Presentation className="w-5 h-5 text-orange-600" />;
    if (n.includes('access')) return <Database className="w-5 h-5 text-rose-600" />;
    if (n.includes('computer applications') || n.includes('kompyuta')) return <Monitor className="w-5 h-5 text-indigo-600" />;
    if (n.includes('vb.net')) return <Code2 className="w-5 h-5 text-purple-600" />;
    if (n.includes('desktop') || n.includes('programu za kompyuta')) return <Layers className="w-5 h-5 text-blue-700" />;
    if (n.includes('c ') || n.includes('lugha ya c')) return <Terminal className="w-5 h-5 text-slate-700" />;
    if (n.includes('web') || n.includes('tovuti')) return <Globe className="w-5 h-5 text-teal-600" />;
    if (n.includes('sql') || n.includes('database') || n.includes('kanzidata')) return <Database className="w-5 h-5 text-amber-600" />;
    if (n.includes('network') || n.includes('mitandao')) return <Network className="w-5 h-5 text-sky-600" />;
    if (n.includes('analysis') || n.includes('uchambuzi')) return <BarChart3 className="w-5 h-5 text-green-600" />;
    if (n.includes('business information systems') || n.includes('mifumo ya habari')) return <Cpu className="w-5 h-5 text-[#0B192C]" />;
    return <Briefcase className="w-5 h-5 text-slate-600" />;
  };

  const activeCategories = isSearching
    ? matchedSkillsGroups
    : (selectedCategoryIndex === 0
        ? t.skills.categories
        : [t.skills.categories[selectedCategoryIndex - 1]]);

  return (
    <section id="skills" className="py-20 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-10 text-left">
          <p className="text-xs font-bold tracking-widest text-[#C59B27] uppercase mb-2">
            {t.skills.subtitle}
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B192C] tracking-tight">
            {t.skills.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {t.skills.description}
          </p>
          <div className="h-1 w-16 bg-[#D4AF37] mt-3 rounded-full" />
        </div>

        {/* Search Active Filter Banner */}
        {isSearching && (
          <div className="mb-8 p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex flex-wrap items-center justify-between gap-3 text-left animate-in fade-in duration-150">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-[#D4AF37] text-[#0B192C]">
                <Search className="w-4 h-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-slate-800">
                  {t.search.filterBadge}: <span className="text-[#0B192C] font-extrabold underline">"{searchQuery}"</span>
                </p>
                <p className="text-[11px] text-slate-600">
                  {totalSkillsMatches} {t.search.skillsMatches}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={clearSearch}
              className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-xs font-bold text-slate-800 transition-colors shadow-xs flex items-center gap-1.5"
            >
              <X className="w-3.5 h-3.5 text-slate-500" />
              <span>{t.search.clearFilter}</span>
            </button>
          </div>
        )}

        {/* Category Filter Controls (Segmented Tabs) - hidden while actively searching */}
        {!isSearching && (
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/70 rounded-xl mb-12 max-w-fit no-print">
            {categoryFilters.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategoryIndex(cat.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B192C] ${
                  selectedCategoryIndex === cat.id
                    ? 'bg-[#0B192C] text-white shadow-sm'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-300/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* No Skills Found State */}
        {isSearching && activeCategories.length === 0 && (
          <div className="py-12 px-6 rounded-3xl bg-white border border-slate-200 text-center space-y-4 max-w-lg mx-auto">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 text-[#C59B27] flex items-center justify-center mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">{t.search.noResultsTitle}</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {t.search.noResultsSkills}
              </p>
            </div>
            <button
              type="button"
              onClick={clearSearch}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B192C] text-white text-xs font-bold hover:bg-[#1E3E62] transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span>{t.search.clearFilter}</span>
            </button>
          </div>
        )}

        {/* Skill Category Blocks */}
        <div className="space-y-12">
          {activeCategories.map((catGroup) => (
            <div key={catGroup.category} className="space-y-4 text-left">
              
              {/* Category Header Strip */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-2 border-b border-slate-300">
                <div>
                  <h3 className="text-xl font-bold text-[#0B192C] tracking-tight">
                    {catGroup.category}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {catGroup.description}
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {catGroup.skills.length} {catGroup.skills.length === 1 ? t.skills.skillUnitSingular : t.skills.skillUnitPlural}
                </span>
              </div>

              {/* Skills Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {catGroup.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-5 rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
                  >
                    <div>
                      {/* Top icon and level tag */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                          {getSkillIcon(skill.name)}
                        </div>
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                          {skill.level}
                        </span>
                      </div>

                      {/* Skill Name */}
                      <h4 className="text-base font-bold text-slate-900 mb-1.5 group-hover:text-[#0B192C] transition-colors">
                        {skill.name}
                      </h4>

                      {/* Skill Description */}
                      <p className="text-xs text-slate-600 leading-relaxed mb-4">
                        {skill.description}
                      </p>
                    </div>

                    {/* Practical Application Area */}
                    <div className="pt-3 border-t border-slate-100 flex items-start gap-1.5 text-[11px] text-slate-500">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-tight font-medium text-slate-700">
                        {t.skills.applicationPrefix}: {skill.useCase}
                      </span>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* Note on Academic Rigor */}
        <div className="mt-14 p-5 rounded-xl bg-slate-100 border border-slate-200 text-left flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-bold text-slate-900">
              {t.skills.rigorTitle}
            </p>
            <p className="text-xs text-slate-600">
              {t.skills.rigorDesc}
            </p>
          </div>
          <a
            href="#attachment"
            className="px-4 py-2 text-xs font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#C59B27] rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm no-print"
          >
            {t.skills.rigorCta}
          </a>
        </div>

      </div>
    </section>
  );
};
