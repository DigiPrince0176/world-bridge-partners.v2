import React, { useState, useMemo } from 'react';
import { PageId } from '../../types';
import { INDUSTRIES_LIST } from '../../data/wbpData';
import { Search, X, ArrowRight, Briefcase } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');

  const filteredIndustries = useMemo(() => {
    if (!query.trim()) return INDUSTRIES_LIST.slice(0, 6);
    const q = query.toLowerCase();
    return INDUSTRIES_LIST.filter(
      (ind) =>
        ind.name.toLowerCase().includes(q) ||
        ind.description.toLowerCase().includes(q) ||
        ind.sampleRoles.some((r) => r.toLowerCase().includes(q)) ||
        (ind.keyDisciplines && ind.keyDisciplines.some((d) => d.toLowerCase().includes(q)))
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#0A0646]/70 backdrop-blur-xs flex items-start justify-center pt-20 px-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl border-t-4 border-[#5A0013] shadow-2xl overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-6 border-b border-[#E4E4E7] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#5A0013] stroke-[1.75]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search practices, industries, or executive roles (e.g. Banking, CIO, VP Operations)..."
            className="w-full text-base focus:outline-none placeholder:text-[#5C5C63] text-[#1D1D20]"
          />
          <button
            onClick={onClose}
            className="p-1.5 text-[#5C5C63] hover:text-[#1D1D20] transition-colors cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-5 h-5 stroke-[1.75]" />
          </button>
        </div>

        <div className="p-4 sm:p-6 max-h-[60vh] overflow-y-auto space-y-4">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#5C5C63] uppercase tracking-[0.14em]">
            <span>{query ? `Search Results (${filteredIndustries.length})` : 'Popular Executive Search Sectors'}</span>
            <span>WorldBridge Practices</span>
          </div>

          <div className="divide-y divide-[#E4E4E7]">
            {filteredIndustries.map((ind) => (
              <div
                key={ind.id}
                onClick={() => {
                  onNavigate(`industries/${ind.id}` as PageId);
                  onClose();
                }}
                className="py-4 px-2 hover:bg-[#FAF8F6] transition-colors cursor-pointer group flex items-start justify-between gap-4"
              >
                <div>
                  <h4 className="font-display text-base font-semibold text-[#0A0646] group-hover:text-[#5A0013] transition-colors flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-[#5A0013] stroke-[1.75]" />
                    {ind.name}
                  </h4>
                  <p className="text-xs text-[#5C5C63] mt-1 line-clamp-1 leading-relaxed">
                    {ind.description}
                  </p>
                  <p className="text-[11px] text-[#555555] mt-1.5 font-medium">
                    {ind.sampleRoles.slice(0, 3).join('  ·  ')}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#5C5C63] group-hover:text-[#5A0013] group-hover:translate-x-0.5 transition-all shrink-0 mt-1 stroke-[1.75]" />
              </div>
            ))}

            {filteredIndustries.length === 0 && (
              <div className="py-8 text-center text-[#5C5C63]">
                <p className="text-sm">No exact practice match found for "{query}".</p>
                <p className="text-xs text-[#5C5C63] mt-1">
                  We specialize in many key industries beyond our core practices.
                </p>
                <button
                  onClick={() => {
                    onNavigate('contact-us');
                    onClose();
                  }}
                  className="mt-4 px-5 py-2.5 bg-[#5A0013] text-white text-[13px] font-semibold uppercase tracking-[0.06em] hover:bg-[#5A0013]/90 transition-colors cursor-pointer"
                >
                  Inquire With A Practice Partner
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="bg-[#F1E9E6] p-4 border-t border-[#E4E4E7] flex items-center justify-between text-xs text-[#5C5C63]">
          <span>Press ESC or click outside to exit</span>
          <button
            onClick={() => {
              onNavigate('industries');
              onClose();
            }}
            className="text-[#5A0013] font-semibold hover:underline cursor-pointer"
          >
            Explore all 11 Industries →
          </button>
        </div>
      </div>
    </div>
  );
};
