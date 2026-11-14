import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { Project } from '../types';
import { PROJECTS_DATA, SKILLS_DATA } from '../data/portfolioData';
import { useLanguage } from './LanguageContext';

export interface MatchedSkill {
  name: string;
  description: string;
  level: string;
  useCase: string;
  category: string;
}

export interface MatchedSkillGroup {
  category: string;
  description: string;
  skills: MatchedSkill[];
}

interface SearchContextType {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  clearSearch: () => void;
  isSearching: boolean;
  matchedProjects: Project[];
  matchedSkillsGroups: MatchedSkillGroup[];
  totalProjectsMatches: number;
  totalSkillsMatches: number;
  totalMatches: number;
  scrollToSection: (sectionId: string, itemId?: string) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export const SearchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');

  const cleanQuery = searchQuery.trim().toLowerCase();
  const isSearching = cleanQuery.length > 0;

  // Filter Projects based on search query
  const matchedProjects = useMemo(() => {
    if (!isSearching) return PROJECTS_DATA;

    return PROJECTS_DATA.filter((project) => {
      const titleMatch = project.title.toLowerCase().includes(cleanQuery);
      const descMatch = project.description.toLowerCase().includes(cleanQuery);
      const fullDescMatch = project.fullDescription?.toLowerCase().includes(cleanQuery) || false;
      const catMatch = project.category.toLowerCase().includes(cleanQuery);
      const tagsMatch = project.tags.some(tag => tag.toLowerCase().includes(cleanQuery));
      const featuresMatch = project.keyFeatures?.some(f => f.toLowerCase().includes(cleanQuery)) || false;
      const impactMatch = project.businessImpact?.toLowerCase().includes(cleanQuery) || false;

      return titleMatch || descMatch || fullDescMatch || catMatch || tagsMatch || featuresMatch || impactMatch;
    });
  }, [cleanQuery, isSearching]);

  // Filter Skills based on search query (combining data and localized categories)
  const matchedSkillsGroups = useMemo(() => {
    // We use the active language's categories from `t.skills.categories`
    const categoriesSource = t.skills.categories;

    if (!isSearching) {
      return categoriesSource.map(cat => ({
        category: cat.category,
        description: cat.description,
        skills: cat.skills.map(s => ({ ...s, category: cat.category })),
      }));
    }

    const filtered: MatchedSkillGroup[] = [];

    categoriesSource.forEach((catGroup) => {
      const categoryNameMatch = catGroup.category.toLowerCase().includes(cleanQuery);
      const categoryDescMatch = catGroup.description.toLowerCase().includes(cleanQuery);

      const matchingSkills = catGroup.skills.filter((skill) => {
        const nameMatch = skill.name.toLowerCase().includes(cleanQuery);
        const descMatch = skill.description.toLowerCase().includes(cleanQuery);
        const useCaseMatch = skill.useCase.toLowerCase().includes(cleanQuery);
        const levelMatch = skill.level.toLowerCase().includes(cleanQuery);

        return categoryNameMatch || categoryDescMatch || nameMatch || descMatch || useCaseMatch || levelMatch;
      });

      if (matchingSkills.length > 0) {
        filtered.push({
          category: catGroup.category,
          description: catGroup.description,
          skills: matchingSkills.map(s => ({ ...s, category: catGroup.category })),
        });
      }
    });

    return filtered;
  }, [cleanQuery, isSearching, t.skills.categories]);

  const totalProjectsMatches = isSearching ? matchedProjects.length : 0;
  const totalSkillsMatches = isSearching
    ? matchedSkillsGroups.reduce((acc, g) => acc + g.skills.length, 0)
    : 0;
  const totalMatches = totalProjectsMatches + totalSkillsMatches;

  const clearSearch = () => {
    setSearchQuery('');
  };

  // Helper to scroll to a section and optionally focus/highlight an item
  const scrollToSection = (sectionId: string, itemId?: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });

      if (itemId) {
        setTimeout(() => {
          const itemEl = document.getElementById(itemId);
          if (itemEl) {
            itemEl.classList.add('ring-4', 'ring-[#D4AF37]', 'transition-all');
            setTimeout(() => {
              itemEl.classList.remove('ring-4', 'ring-[#D4AF37]');
            }, 2500);
          }
        }, 500);
      }
    }
  };

  // Global keyboard shortcut: Pressing '/' focuses search input unless inside input/textarea
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        const searchInput = document.getElementById('top-global-search-input') as HTMLInputElement | null;
        if (searchInput) {
          searchInput.focus();
          searchInput.select();
        }
      } else if (e.key === 'Escape' && isSearching) {
        clearSearch();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearching]);

  return (
    <SearchContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
        clearSearch,
        isSearching,
        matchedProjects,
        matchedSkillsGroups,
        totalProjectsMatches,
        totalSkillsMatches,
        totalMatches,
        scrollToSection,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
};
