import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  X, 
  Layers, 
  Briefcase, 
  ChevronRight, 
  Database, 
  Code2, 
  Network, 
  BarChart2, 
  ArrowUpRight,
  Sparkles,
  Command
} from 'lucide-react';
import { useSearch } from '../context/SearchContext';
import { useLanguage } from '../context/LanguageContext';

interface TopSearchBarProps {
  variant?: 'navbar' | 'banner';
  className?: string;
}

export const TopSearchBar: React.FC<TopSearchBarProps> = ({ variant = 'navbar', className = '' }) => {
  const { 
    searchQuery, 
    setSearchQuery, 
    clearSearch, 
    isSearching, 
    matchedProjects, 
    matchedSkillsGroups, 
    totalProjectsMatches, 
    totalSkillsMatches, 
    totalMatches,
    scrollToSection 
  } = useSearch();

  const { language, t } = useLanguage();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectProject = (projectId: string) => {
    setIsDropdownOpen(false);
    scrollToSection('projects', projectId);
  };

  const handleSelectSkill = (categoryName: string) => {
    setIsDropdownOpen(false);
    scrollToSection('skills');
  };

  const handleTagClick = (tag: string) => {
    setSearchQuery(tag);
    setIsDropdownOpen(true);
    inputRef.current?.focus();
  };

  // Icon selector for project category
  const getProjectIcon = (category: string) => {
    const c = category.toLowerCase();
    if (c.includes('database') || c.includes('sql') || c.includes('kanzidata')) return <Database className="w-3.5 h-3.5 text-amber-500" />;
    if (c.includes('software') || c.includes('vb') || c.includes('programu')) return <Code2 className="w-3.5 h-3.5 text-purple-500" />;
    if (c.includes('network') || c.includes('mtandao')) return <Network className="w-3.5 h-3.5 text-sky-500" />;
    if (c.includes('data') || c.includes('analytics') || c.includes('uchambuzi')) return <BarChart2 className="w-3.5 h-3.5 text-emerald-500" />;
    return <Layers className="w-3.5 h-3.5 text-slate-400" />;
  };

  // In navbar mode: compact, sleek search bar
  if (variant === 'navbar') {
    return (
      <div ref={containerRef} className={`relative ${className}`}>
        <div className="relative flex items-center">
          <div className="absolute left-3 pointer-events-none text-slate-400 flex items-center">
            <Search className="w-3.5 h-3.5 text-slate-400" />
          </div>

          <input
            id="top-global-search-input"
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setIsDropdownOpen(true);
            }}
            onFocus={() => setIsDropdownOpen(true)}
            placeholder={t.search.placeholder}
            className="w-48 xl:w-64 bg-slate-800/90 text-white placeholder:text-slate-400 text-xs rounded-xl pl-8 pr-14 py-1.5 border border-slate-700/80 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all shadow-inner"
          />

          <div className="absolute right-2.5 flex items-center gap-1">
            {isSearching ? (
              <button
                type="button"
                onClick={clearSearch}
                className="p-0.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                title={t.search.clearFilter}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <span className="hidden xl:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-700/50 rounded border border-slate-600/60 pointer-events-none">
                /
              </span>
            )}
          </div>
        </div>

        {/* Live Search Results Dropdown Popover */}
        {isDropdownOpen && isSearching && (
          <div className="absolute top-full mt-2 left-0 right-0 sm:right-auto sm:w-[420px] bg-[#0B192C] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150 text-left">
            
            {/* Header info strip */}
            <div className="px-4 py-2.5 bg-slate-800/80 border-b border-slate-700/80 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-200 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{totalMatches} {t.search.resultsSummary}</span>
              </span>
              <button
                type="button"
                onClick={clearSearch}
                className="text-[11px] text-[#D4AF37] hover:underline font-medium"
              >
                {t.search.clearFilter}
              </button>
            </div>

            {/* Dropdown Body */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-3">
              
              {/* Projects section in dropdown */}
              {matchedProjects.length > 0 && (
                <div>
                  <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                    <span>{t.nav.projects}</span>
                    <span className="bg-[#D4AF37]/20 text-[#D4AF37] px-1.5 py-0.2 rounded text-[10px]">
                      {matchedProjects.length}
                    </span>
                  </div>
                  <div className="space-y-1 mt-1">
                    {matchedProjects.slice(0, 4).map((p) => (
                      <div
                        key={p.id}
                        onClick={() => handleSelectProject(p.id)}
                        className="px-2.5 py-2 rounded-xl hover:bg-white/10 transition-colors cursor-pointer group flex items-start justify-between gap-2"
                      >
                        <div className="flex items-start gap-2">
                          <div className="p-1 rounded-lg bg-slate-800 border border-slate-700 mt-0.5">
                            {getProjectIcon(p.category)}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-tight">
                              {p.title}
                            </p>
                            <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                              {p.description}
                            </p>
                            <div className="flex items-center gap-1.5 mt-1">
                              <span className="text-[9px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 font-medium">
                                {p.category}
                              </span>
                              {p.tags.slice(0, 2).map((tag) => (
                                <span key={tag} className="text-[9px] text-[#D4AF37]">
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white shrink-0 mt-1" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills section in dropdown */}
              {matchedSkillsGroups.length > 0 && (
                <div>
                  <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between border-t border-slate-800 pt-2">
                    <span>{t.nav.skills}</span>
                    <span className="bg-emerald-500/20 text-emerald-400 px-1.5 py-0.2 rounded text-[10px]">
                      {totalSkillsMatches}
                    </span>
                  </div>
                  <div className="space-y-1 mt-1">
                    {matchedSkillsGroups.map((g) => (
                      <div key={g.category} className="space-y-1">
                        <span className="px-2 text-[10px] font-semibold text-slate-400 block mt-1">
                          {g.category}:
                        </span>
                        {g.skills.slice(0, 3).map((skill) => (
                          <div
                            key={skill.name}
                            onClick={() => handleSelectSkill(g.category)}
                            className="px-2.5 py-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer group flex items-center justify-between text-xs"
                          >
                            <div className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                              <span className="text-white group-hover:text-[#D4AF37] font-medium">
                                {skill.name}
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono">
                                ({skill.level})
                              </span>
                            </div>
                            <span className="text-[10px] text-slate-400 line-clamp-1 max-w-[120px]">
                              {skill.useCase}
                            </span>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* No matches fallback */}
              {totalMatches === 0 && (
                <div className="py-6 px-4 text-center space-y-2">
                  <p className="text-xs font-semibold text-slate-300">
                    {t.search.noResultsTitle}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {language === 'en' 
                      ? `No items found matching "${searchQuery}". Try selecting a topic below:`
                      : `Hakuna vitu vinavyolingana na "${searchQuery}". Jaribu mada hapa chini:`}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
                    {t.search.popularTags.slice(0, 5).map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => handleTagClick(tag)}
                        className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-slate-300 hover:bg-[#D4AF37] hover:text-[#0B192C] transition-colors"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Bottom jump buttons */}
            <div className="px-3 py-2 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-[11px]">
              <button
                type="button"
                onClick={() => {
                  setIsDropdownOpen(false);
                  scrollToSection('projects');
                }}
                className="text-slate-300 hover:text-white flex items-center gap-1"
              >
                <span>{t.search.jumpToProjects}</span>
                <ArrowUpRight className="w-3 h-3 text-[#D4AF37]" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsDropdownOpen(false);
                  scrollToSection('skills');
                }}
                className="text-slate-300 hover:text-white flex items-center gap-1"
              >
                <span>{t.search.jumpToSkills}</span>
                <ArrowUpRight className="w-3 h-3 text-[#D4AF37]" />
              </button>
            </div>

          </div>
        )}
      </div>
    );
  }

  // Banner variant: for top of page / hero quick filter banner
  return (
    <div ref={containerRef} className={`w-full max-w-4xl mx-auto ${className} no-print`}>
      <div className="p-3 sm:p-4 rounded-2xl bg-[#0B192C] border-2 border-slate-700/80 shadow-xl relative text-left">
        
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Main search bar */}
          <div className="relative flex-grow">
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#D4AF37]">
              <Search className="w-4 h-4" />
            </div>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.search.placeholder}
              className="w-full bg-[#11243B] text-white placeholder:text-slate-400 text-xs sm:text-sm rounded-xl pl-10 pr-10 py-3 border border-slate-600/80 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition-all shadow-inner"
            />

            {isSearching && (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                title={t.search.clearFilter}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Match Count or Jump Buttons */}
          {isSearching && (
            <div className="flex items-center gap-2 shrink-0">
              <span className="px-3 py-2 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold whitespace-nowrap">
                {totalMatches} {language === 'en' ? 'matches' : 'matokeo'}
              </span>
              <button
                type="button"
                onClick={clearSearch}
                className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-600 transition-colors whitespace-nowrap"
              >
                {t.search.clearFilter}
              </button>
            </div>
          )}
        </div>

        {/* Quick Filter Tag Pills */}
        <div className="mt-3 pt-2.5 border-t border-slate-800 flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-slate-400 font-medium text-[11px] mr-1">
            {t.search.quickFilterLabel}
          </span>
          {t.search.popularTags.map((tag) => {
            const isActive = searchQuery.toLowerCase() === tag.toLowerCase();
            return (
              <button
                key={tag}
                type="button"
                onClick={() => handleTagClick(tag)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#D4AF37] text-[#0B192C] font-bold shadow-xs'
                    : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};
