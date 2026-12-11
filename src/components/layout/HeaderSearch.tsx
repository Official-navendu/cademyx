'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Search,
  X,
  ArrowRight,
  GraduationCap,
  FileText,
  Globe,
  CornerDownLeft,
} from 'lucide-react';
import {
  searchWebsite,
  POPULAR_SEARCH_TOPICS,
  EMPTY_STATE_SUGGESTIONS,
  SearchResultItem,
  SearchResultType,
} from '@/lib/search';
import { cn } from '@/lib/utils';

interface HeaderSearchProps {
  variant: 'desktop' | 'mobile';
}

const TYPE_STYLES: Record<SearchResultType, string> = {
  Programme: 'bg-[#F3F5FF] text-[#182A9A] border-[#DCE3FF]',
  Blog: 'bg-[#EEF2FF] text-[#101F70] border-[#C7D2FE]',
  Page: 'bg-slate-50 text-[#26345C] border-slate-200',
};

function TypeIcon({ type }: { type: SearchResultType }) {
  if (type === 'Programme') {
    return <GraduationCap className="w-3.5 h-3.5 text-[#182A9A] shrink-0" aria-hidden="true" />;
  }
  if (type === 'Blog') {
    return <FileText className="w-3.5 h-3.5 text-[#101F70] shrink-0" aria-hidden="true" />;
  }
  return <Globe className="w-3.5 h-3.5 text-[#6573A8] shrink-0" aria-hidden="true" />;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function HighlightText({ text, query }: { text: string; query: string }) {
  const tokens = query
    .trim()
    .split(/\s+/)
    .filter((t) => t.length >= 2)
    .map(escapeRegExp);

  if (tokens.length === 0) return <>{text}</>;

  const regex = new RegExp(`(${tokens.join('|')})`, 'gi');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, idx) =>
        tokens.some((t) => new RegExp(`^${t}$`, 'i').test(part)) ? (
          <mark
            key={idx}
            className="bg-[#DCE3FF]/90 text-[#101F70] rounded px-0.5 font-semibold"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export const HeaderSearch: React.FC<HeaderSearchProps> = ({ variant }) => {
  const pathname = usePathname();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
    setShowAll(false);
    setActiveIndex(-1);
  }

  // Short debounce (150ms) to avoid unnecessary searches while typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
      setActiveIndex(-1);
    }, 150);
    return () => clearTimeout(timer);
  }, [query]);

  // Close desktop dropdown on outside click
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // Focus mobile input when opened
  useEffect(() => {
    if (variant === 'mobile' && isOpen) {
      const id = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(id);
    }
  }, [variant, isOpen]);

  const allResults = useMemo(() => {
    if (!debouncedQuery.trim()) return [];
    return searchWebsite(debouncedQuery);
  }, [debouncedQuery]);

  const displayedResults: SearchResultItem[] = useMemo(() => {
    if (showAll) return allResults;
    return allResults.slice(0, 6);
  }, [allResults, showAll]);

  const hasQuery = debouncedQuery.trim().length > 0;

  const handleClear = () => {
    setQuery('');
    setDebouncedQuery('');
    setShowAll(false);
    setActiveIndex(-1);
    inputRef.current?.focus();
  };

  const handleSelectResult = (url: string) => {
    setIsOpen(false);
    setShowAll(false);
    router.push(url);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setIsOpen(false);
      inputRef.current?.blur();
      return;
    }

    if (e.key === 'ArrowDown') {
      if (displayedResults.length === 0) return;
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % displayedResults.length);
      return;
    }

    if (e.key === 'ArrowUp') {
      if (displayedResults.length === 0) return;
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? displayedResults.length - 1 : prev - 1));
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      if (activeIndex >= 0 && displayedResults[activeIndex]) {
        handleSelectResult(displayedResults[activeIndex].url);
      } else if (query.trim()) {
        // Immediate search + show all matching results on Enter
        setDebouncedQuery(query);
        setShowAll(true);
        setIsOpen(true);
      }
    }
  };

  const renderPanelContent = () => {
    if (!hasQuery) {
      return (
        <div className="p-4 space-y-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#6573A8] mb-2">
              Popular Topics
            </p>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR_SEARCH_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => {
                    setQuery(topic);
                    setDebouncedQuery(topic);
                    setShowAll(false);
                    inputRef.current?.focus();
                  }}
                  className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#F3F5FF] text-[#182A9A] border border-[#DCE3FF] hover:bg-[#182A9A] hover:text-white transition-colors cursor-pointer"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[#DCE3FF]/70 pt-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#6573A8] mb-2">
              Quick Access
            </p>
            <ul className="space-y-1">
              {EMPTY_STATE_SUGGESTIONS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.url}
                    onClick={() => setIsOpen(false)}
                    className="flex items-start justify-between gap-3 p-2 rounded-xl hover:bg-[#F3F5FF] transition-colors group"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <TypeIcon type={item.type} />
                        <span className="text-xs sm:text-sm font-semibold text-[#101F70] group-hover:text-[#182A9A] truncate">
                          {item.title}
                        </span>
                      </div>
                      <p className="text-xs text-[#6573A8] line-clamp-1 mt-0.5 pl-5">
                        {item.description}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 mt-0.5',
                        TYPE_STYLES[item.type]
                      )}
                    >
                      {item.type}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      );
    }

    if (allResults.length === 0) {
      return (
        <div className="p-5 text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-[#F3F5FF] border border-[#DCE3FF] flex items-center justify-center mx-auto">
            <Search className="w-4 h-4 text-[#182A9A]" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#101F70]">
              No results found for &ldquo;{debouncedQuery}&rdquo;
            </p>
            <p className="text-xs text-[#6573A8] mt-1">
              Try searching for a programme name, subject, doctoral pathway, or blog topic.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-1.5 pt-1">
            {POPULAR_SEARCH_TOPICS.slice(0, 5).map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => {
                  setQuery(topic);
                  setDebouncedQuery(topic);
                }}
                className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#F3F5FF] text-[#182A9A] border border-[#DCE3FF] hover:bg-[#182A9A] hover:text-white transition-colors cursor-pointer"
              >
                {topic}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleClear}
            className="text-xs font-semibold text-[#182A9A] hover:underline cursor-pointer"
          >
            Clear search
          </button>
        </div>
      );
    }

    return (
      <div>
        <div className="px-4 py-2.5 bg-[#F3F5FF]/70 border-b border-[#DCE3FF] flex items-center justify-between text-[11px] font-semibold text-[#6573A8]">
          <span>
            Showing {displayedResults.length} of {allResults.length}{' '}
            {allResults.length === 1 ? 'result' : 'results'}
          </span>
          {!showAll && allResults.length > displayedResults.length && (
            <span className="hidden sm:inline-flex items-center gap-1 text-[#182A9A]">
              Press <CornerDownLeft className="w-3 h-3" aria-hidden="true" /> for all
            </span>
          )}
        </div>

        <ul
          role="listbox"
          aria-label="Search results"
          className="divide-y divide-[#DCE3FF]/60 max-h-[60vh] sm:max-h-[400px] overflow-y-auto"
        >
          {displayedResults.map((item, idx) => {
            const isHighlighted = idx === activeIndex;
            return (
              <li key={item.id} role="option" aria-selected={isHighlighted}>
                <Link
                  href={item.url}
                  onClick={() => {
                    setIsOpen(false);
                    setShowAll(false);
                  }}
                  className={cn(
                    'flex items-start justify-between gap-3 px-4 py-3 transition-colors group',
                    isHighlighted ? 'bg-[#F3F5FF]' : 'hover:bg-[#F3F5FF]/80'
                  )}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <TypeIcon type={item.type} />
                      <span className="text-sm font-bold text-[#101F70] group-hover:text-[#182A9A] leading-snug">
                        <HighlightText text={item.title} query={debouncedQuery} />
                      </span>
                    </div>
                    <p className="text-xs text-[#26345C]/85 line-clamp-2 mt-1 pl-5.5">
                      <HighlightText text={item.description} query={debouncedQuery} />
                    </p>
                    <div className="flex items-center gap-2 mt-1.5 pl-5.5 text-[11px] text-[#6573A8]">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate font-mono text-[10px]">{item.url}</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0 pt-0.5">
                    <span
                      className={cn(
                        'text-[10px] font-bold px-2 py-0.5 rounded-full border',
                        TYPE_STYLES[item.type]
                      )}
                    >
                      {item.type}
                    </span>
                    <ArrowRight
                      className="w-3.5 h-3.5 text-[#6573A8] group-hover:text-[#182A9A] group-hover:translate-x-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        {!showAll && allResults.length > displayedResults.length && (
          <div className="p-2.5 border-t border-[#DCE3FF] bg-[#F3F5FF]/40">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="w-full py-2 px-3 rounded-xl text-xs font-bold text-[#182A9A] hover:bg-[#F3F5FF] border border-[#DCE3FF] transition-colors cursor-pointer"
            >
              View all {allResults.length} matching results
            </button>
          </div>
        )}
      </div>
    );
  };

  if (variant === 'mobile') {
    return (
      <div className="lg:hidden flex items-center" ref={containerRef}>
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open website search"
          aria-expanded={isOpen}
          className="min-h-[44px] min-w-[44px] p-2.5 rounded-xl text-[#101F70] hover:bg-[#F3F5FF] transition-colors focus-visible:outline-2 focus-visible:outline-[#182A9A] flex items-center justify-center cursor-pointer active:scale-95"
        >
          <Search className="h-5 w-5 text-[#101F70]" aria-hidden="true" />
        </button>

        {isOpen && (
          <div
            className="fixed inset-0 z-50 bg-[#101F70]/35 flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Search CademyX"
          >
            <div className="bg-white border-b border-[#DCE3FF] shadow-xl w-full">
              <div className="max-w-3xl mx-auto px-3 sm:px-4 py-3 flex items-center gap-2">
                <div className="relative flex-1 min-w-0">
                  <Search
                    className="w-4 h-4 text-[#182A9A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    ref={inputRef}
                    type="search"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setShowAll(false);
                    }}
                    onKeyDown={handleKeyDown}
                    placeholder="Search programmes, blogs and topics..."
                    aria-label="Search programmes, blogs and topics"
                    className="w-full min-h-[44px] pl-9 pr-9 py-2.5 text-sm text-[#101F70] placeholder:text-[#6573A8] bg-[#F3F5FF]/70 border border-[#DCE3FF] rounded-xl focus:outline-none focus:border-[#182A9A] focus:bg-white transition-colors"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={handleClear}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[32px] min-w-[32px] flex items-center justify-center rounded-full text-[#6573A8] hover:text-[#101F70] hover:bg-[#DCE3FF]/50 transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close search"
                  className="min-h-[44px] px-3.5 rounded-xl text-xs font-bold text-[#101F70] hover:bg-[#F3F5FF] border border-[#DCE3FF] shrink-0 cursor-pointer"
                >
                  Close
                </button>
              </div>

              <div className="max-w-3xl mx-auto border-t border-[#DCE3FF]/70">
                {renderPanelContent()}
              </div>
            </div>

            <div
              className="flex-1"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="hidden lg:block relative" ref={containerRef}>
      <div className="relative flex items-center">
        <Search
          className="w-4 h-4 text-[#182A9A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setShowAll(false);
          }}
          onKeyDown={handleKeyDown}
                  placeholder="Search programmes, blogs and topics..."
                  aria-label="Search programmes, blogs and topics"
                  className="w-44 xl:w-64 pl-9 pr-8 py-1.5 xl:py-2 text-xs xl:text-sm text-[#101F70] placeholder:text-[#6573A8] bg-[#F3F5FF]/70 border border-[#DCE3FF] rounded-full focus:outline-none focus:border-[#182A9A] focus:bg-white focus:w-52 xl:focus:w-72 transition-all duration-200"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-[#6573A8] hover:text-[#101F70] hover:bg-[#DCE3FF]/60 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2.5 w-[440px] xl:w-[490px] bg-white rounded-2xl border border-[#DCE3FF] shadow-[0_16px_40px_-8px_rgba(16,31,112,0.18)] overflow-hidden z-50">
          {renderPanelContent()}
        </div>
      )}
    </div>
  );
};
