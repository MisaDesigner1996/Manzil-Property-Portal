import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowUpRight,
  Search,
  MapPin,
  ChevronDown,
  Sparkles,
  Check,
  X,
} from 'lucide-react';
import {
  GOVERNORATES,
  PROPERTY_TYPES,
  AI_SUGGESTED_PROMPTS,
} from '../data/manzilData';
import type { SearchFilters } from './HeroOption2';

interface HeroOption1Props {
  lang: 'en' | 'ar';
  filters: SearchFilters;
  onUpdateFilters: (next: SearchFilters) => void;
  onExecuteSearch: () => void;
  aiQuery: string;
  onAiQueryChange: (q: string) => void;
  onExecuteAiSearch: (promptOverride?: string) => void;
  stats: {
    listings: number;
    agents: number;
    agencies: number;
    areas: number;
  };
  onExploreClick: () => void;
}

export const HeroOption1: React.FC<HeroOption1Props> = ({
  lang,
  filters,
  onUpdateFilters,
  onExecuteSearch,
  aiQuery,
  onAiQueryChange,
  onExecuteAiSearch,
  stats,
  onExploreClick,
}) => {
  const [searchMode, setSearchMode] = useState<'buy' | 'rent' | 'ai'>('buy');
  const [locationOpen, setLocationOpen] = useState(false);
  const [locationFilter, setLocationFilter] = useState('');
  const locationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (locationRef.current && !locationRef.current.contains(e.target as Node)) {
        setLocationOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isAr = lang === 'ar';

  const handleModeChange = (mode: 'buy' | 'rent' | 'ai') => {
    setSearchMode(mode);
    if (mode === 'buy') {
      onUpdateFilters({ ...filters, propertyFor: 'sale', maxPrice: '' });
    } else if (mode === 'rent') {
      onUpdateFilters({ ...filters, propertyFor: 'rent', maxPrice: '' });
    }
  };

  const toggleLocation = (area: string) => {
    const exists = filters.locations.includes(area);
    const next = exists
      ? filters.locations.filter((l) => l !== area)
      : [...filters.locations, area];
    onUpdateFilters({ ...filters, locations: next, governorate: '' });
  };

  const priceOptions =
    filters.propertyFor === 'sale' || searchMode === 'buy'
      ? [
          { value: '', label: 'Any price' },
          { value: '75000', label: 'Up to 75,000 BHD' },
          { value: '120000', label: 'Up to 120,000 BHD' },
          { value: '200000', label: 'Up to 200,000 BHD' },
          { value: '350000', label: 'Up to 350,000 BHD' },
        ]
      : [
          { value: '', label: 'Any price' },
          { value: '600', label: 'Up to 600 BHD/mo' },
          { value: '1000', label: 'Up to 1,000 BHD/mo' },
          { value: '1500', label: 'Up to 1,500 BHD/mo' },
          { value: '2500', label: 'Up to 2,500 BHD/mo' },
        ];

  return (
    <section id="top" className="bg-white pt-8 pb-10 sm:pt-12 sm:pb-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {/* Option 1 Editorial Split Top */}
        <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#483579]">
              {isAr ? 'العقارات في البحرين' : 'Bahrain Real Estate'}
            </p>
            <h1 className="text-balance mt-3 font-heading text-[clamp(2.35rem,4.5vw,3.85rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#191c1d]">
              {isAr
                ? 'اعثر على منزلك القادم في البحرين'
                : 'Find your next home in Bahrain'}
            </h1>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end lg:text-end">
            <p className="max-w-md text-base leading-relaxed text-[#494550]">
              {isAr
                ? 'تصفح مئات الفلل والشقق للبيع والإيجار في جميع أنحاء المملكة.'
                : 'Browse hundreds of villas and apartments for sale and rent across the Kingdom.'}
            </p>
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex h-12 cursor-pointer items-center gap-3 rounded-full bg-[#311d61] ps-5 pe-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#483579]"
            >
              <span>{isAr ? 'استكشف العقارات' : 'Explore Properties'}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#311d61]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>

        {/* Sweeping Rounded Architectural Photo + Nested Floating Search Dock */}
        <div className="relative mt-8 overflow-visible rounded-3xl">
          <div className="relative min-h-[470px] overflow-hidden rounded-3xl bg-[#311d61] sm:min-h-[510px]">
            <img
              src="/assets/manzil/prop-txmw900rtod86t5w.webp"
              alt="Modern luxury villa with private pool and garden in Bahrain"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#191c1d]/85 via-[#311d61]/30 to-[#311d61]/15"
              aria-hidden="true"
            />

            <div className="relative z-10 flex min-h-[470px] flex-col justify-end p-4 sm:min-h-[510px] sm:p-8 lg:p-10">
              <div className="mx-auto w-full max-w-5xl">
                <div className="inline-flex rounded-t-2xl bg-white/95 p-1.5 backdrop-blur-md">
                  {[
                    { id: 'buy' as const, label: isAr ? 'شراء' : 'Buy' },
                    { id: 'rent' as const, label: isAr ? 'إيجار' : 'Rent' },
                    { id: 'ai' as const, label: 'Manzil AI', badge: 'BETA' },
                  ].map((tab) => {
                    const active = searchMode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => handleModeChange(tab.id)}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-150 sm:px-5 sm:text-sm whitespace-nowrap ${
                          active
                            ? 'bg-[#311d61] text-white shadow-sm'
                            : 'text-[#494550] hover:text-[#311d61]'
                        }`}
                      >
                        <span>{tab.label}</span>
                        {tab.badge && (
                          <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-bold tracking-wider ${
                              active
                                ? 'bg-[#ffdea4] text-[#261900]'
                                : 'bg-[#e9ddff] text-[#311d61]'
                            }`}
                          >
                            {tab.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-b-2xl rounded-tr-2xl border border-[#e5e7eb] bg-white p-4 shadow-[0_20px_48px_rgba(0,0,0,0.18)] sm:p-5">
                  {searchMode !== 'ai' && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        onExecuteSearch();
                      }}
                      className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-center md:gap-0 md:divide-x md:divide-[#e5e7eb]"
                    >
                      <div ref={locationRef} className="relative md:col-span-4 md:pe-4">
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#494550]">
                          {isAr ? 'الموقع' : 'Location'}
                        </label>
                        <button
                          type="button"
                          onClick={() => setLocationOpen((v) => !v)}
                          className="mt-1 flex w-full cursor-pointer items-center justify-between gap-2 text-start text-sm font-medium text-[#191c1d]"
                        >
                          <span className="flex items-center gap-2 truncate">
                            <MapPin className="h-4 w-4 shrink-0 text-[#483579]" />
                            <span className="truncate">
                              {filters.locations.length > 0
                                ? `${filters.locations.length} areas selected`
                                : filters.governorate
                                ? `${filters.governorate} Governorate`
                                : isAr
                                ? 'اختر المدن والمناطق'
                                : 'Select cities & areas'}
                            </span>
                          </span>
                          <ChevronDown className="h-4 w-4 shrink-0 text-[#494550]" />
                        </button>

                        {locationOpen && (
                          <div className="absolute start-0 bottom-full z-50 mb-3 w-full min-w-[290px] rounded-2xl border border-[#e5e7eb] bg-white p-3 shadow-2xl sm:w-80">
                            <div className="flex items-center justify-between gap-2 border-b border-[#e5e7eb] pb-2">
                              <input
                                type="text"
                                value={locationFilter}
                                onChange={(e) => setLocationFilter(e.target.value)}
                                placeholder="Filter Bahrain areas..."
                                className="w-full bg-transparent text-xs text-[#191c1d] outline-none placeholder:text-[#7a7581]"
                              />
                              {filters.locations.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    onUpdateFilters({ ...filters, locations: [] })
                                  }
                                  className="shrink-0 cursor-pointer text-[11px] font-semibold text-[#483579] hover:underline"
                                >
                                  Clear
                                </button>
                              )}
                            </div>
                            <div className="mt-2 max-h-60 space-y-3 overflow-y-auto pe-1">
                              {GOVERNORATES.map((gov) => {
                                const areas = gov.areas.filter((a) =>
                                  a.toLowerCase().includes(locationFilter.toLowerCase())
                                );
                                if (areas.length === 0) return null;
                                return (
                                  <div key={gov.key}>
                                    <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-[#483579]">
                                      {gov.name}
                                    </p>
                                    <div className="mt-1 space-y-0.5">
                                      {areas.map((area) => {
                                        const checked = filters.locations.includes(area);
                                        return (
                                          <button
                                            key={area}
                                            type="button"
                                            onClick={() => toggleLocation(area)}
                                            className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 text-start text-xs transition-colors ${
                                              checked
                                                ? 'bg-[#e9ddff] font-semibold text-[#311d61]'
                                                : 'text-[#191c1d] hover:bg-[#f3f4f5]'
                                            }`}
                                          >
                                            <span>{area}</span>
                                            {checked && <Check className="h-3.5 w-3.5" />}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="md:col-span-2 md:px-4">
                        <label
                          htmlFor="opt1-type"
                          className="block text-[11px] font-semibold uppercase tracking-wider text-[#494550]"
                        >
                          {isAr ? 'نوع العقار' : 'Property type'}
                        </label>
                        <select
                          id="opt1-type"
                          value={filters.propertyType}
                          onChange={(e) =>
                            onUpdateFilters({ ...filters, propertyType: e.target.value })
                          }
                          className="mt-1 w-full cursor-pointer bg-transparent text-sm font-medium text-[#191c1d] outline-none"
                        >
                          <option value="">Any type</option>
                          {PROPERTY_TYPES.map((pt) => (
                            <option key={pt.type} value={pt.type}>
                              {pt.label}
                            </option>
                          ))}
                          <option value="Duplex">Duplex</option>
                        </select>
                      </div>

                      <div className="md:col-span-2 md:px-4">
                        <label
                          htmlFor="opt1-beds"
                          className="block text-[11px] font-semibold uppercase tracking-wider text-[#494550]"
                        >
                          {isAr ? 'الغرف' : 'Beds'}
                        </label>
                        <select
                          id="opt1-beds"
                          value={filters.bedrooms}
                          onChange={(e) =>
                            onUpdateFilters({ ...filters, bedrooms: e.target.value })
                          }
                          className="mt-1 w-full cursor-pointer bg-transparent text-sm font-medium text-[#191c1d] outline-none"
                        >
                          <option value="">Beds (any)</option>
                          <option value="0">Studio</option>
                          <option value="1">1+ beds</option>
                          <option value="2">2+ beds</option>
                          <option value="3">3+ beds</option>
                          <option value="4">4+ beds</option>
                          <option value="5">5+ beds</option>
                        </select>
                      </div>

                      <div className="md:col-span-2 md:px-4">
                        <label
                          htmlFor="opt1-price"
                          className="block text-[11px] font-semibold uppercase tracking-wider text-[#494550]"
                        >
                          {isAr ? 'السعر' : 'Price'}
                        </label>
                        <select
                          id="opt1-price"
                          value={filters.maxPrice}
                          onChange={(e) =>
                            onUpdateFilters({ ...filters, maxPrice: e.target.value })
                          }
                          className="mt-1 w-full cursor-pointer bg-transparent text-sm font-medium text-[#191c1d] outline-none"
                        >
                          {priceOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="md:col-span-2 md:ps-4">
                        <button
                          type="submit"
                          className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#311d61] px-5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#483579]"
                        >
                          <Search className="h-4 w-4" />
                          <span>{isAr ? 'بحث' : 'Search'}</span>
                        </button>
                      </div>
                    </form>
                  )}

                  <div
                    className={`${
                      searchMode !== 'ai'
                        ? 'mt-4 border-t border-[#e5e7eb] pt-4'
                        : ''
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#311d61]">
                          <Sparkles className="h-3.5 w-3.5 text-[#483579]" />
                          Manzil AI
                        </span>
                        <span className="rounded bg-[#e9ddff] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[#311d61]">
                          BETA
                        </span>
                        <span className="text-xs text-[#494550]">
                          Describe your lifestyle — we find the match
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {AI_SUGGESTED_PROMPTS.map((prompt) => (
                          <button
                            key={prompt}
                            type="button"
                            onClick={() => {
                              onAiQueryChange(prompt);
                              onExecuteAiSearch(prompt);
                            }}
                            className="cursor-pointer rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] px-2.5 py-1 text-xs font-medium text-[#311d61] transition-colors hover:border-[#483579] hover:bg-[#e9ddff]/50"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        onExecuteAiSearch();
                      }}
                      className="mt-2.5 flex flex-col gap-2 sm:flex-row"
                    >
                      <div className="relative flex-1">
                        <input
                          type="text"
                          value={aiQuery}
                          onChange={(e) => onAiQueryChange(e.target.value)}
                          placeholder="Describe what you're looking for — schools, commute, family size, budget..."
                          className="h-11 w-full rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] px-4 pe-9 text-sm text-[#191c1d] outline-none transition-colors focus:border-[#483579] focus:bg-white"
                        />
                        {aiQuery && (
                          <button
                            type="button"
                            aria-label="Clear AI search"
                            onClick={() => onAiQueryChange('')}
                            className="absolute end-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#7a7581] hover:text-[#191c1d]"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <button
                        type="submit"
                        className="h-11 shrink-0 cursor-pointer rounded-xl bg-[#483579] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#311d61]"
                      >
                        Find properties
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column Hairline-Divided Statistics Strip */}
        <div className="mt-10 grid grid-cols-2 divide-y divide-[#e5e7eb] border-b border-[#e5e7eb] pb-10 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {[
            { value: stats.listings, label: isAr ? 'إعلان نشط' : 'Live listings' },
            { value: stats.agents, label: isAr ? 'وكيل معتمد' : 'Expert agents' },
            { value: stats.agencies, label: isAr ? 'وكالة عقارية' : 'Agencies' },
            { value: stats.areas, label: isAr ? 'منطقة مغطاة' : 'Areas covered' },
          ].map((stat) => (
            <div key={stat.label} className="px-4 py-4 text-center sm:py-2">
              <div className="tabular-nums font-heading text-3xl font-bold tracking-tight text-[#311d61] sm:text-4xl lg:text-5xl">
                {stat.value.toLocaleString('en-US')}
              </div>
              <p className="mt-1.5 text-xs font-medium text-[#494550] sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
