import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  MapPin,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Check,
  X,
  ArrowUpRight,
} from 'lucide-react';
import {
  GOVERNORATES,
  PROPERTY_TYPES,
  AI_SUGGESTED_PROMPTS,
  PROPERTIES,
  Property,
} from '../data/manzilData';
import type { SearchFilters } from './HeroOption2';
import luxuryVillaImg from '../assets/images/luxury_bahrain_villa_1795701942602.jpg';

interface HeroOption3Props {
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
  onQuickFilter: (forType: 'sale' | 'rent' | 'commercial') => void;
  onSelectProperty: (property: Property) => void;
}

export const HeroOption3: React.FC<HeroOption3Props> = ({
  lang,
  filters,
  onUpdateFilters,
  onExecuteSearch,
  aiQuery,
  onAiQueryChange,
  onExecuteAiSearch,
  stats,
  onQuickFilter,
  onSelectProperty,
}) => {
  const [searchMode, setSearchMode] = useState<'buy' | 'rent' | 'ai'>('buy');
  const [locationOpen, setLocationOpen] = useState(false);
  const [locationFilter, setLocationFilter] = useState('');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const locationRef = useRef<HTMLDivElement>(null);

  const spotlightList = PROPERTIES.filter((p) => p.isFeatured).slice(0, 5);
  const currentSpotlight = spotlightList[spotlightIndex % spotlightList.length] || PROPERTIES[0];
  const secondarySpotlight =
    spotlightList[(spotlightIndex + 1) % spotlightList.length] || PROPERTIES[1];
  const tertiarySpotlight =
    spotlightList[(spotlightIndex + 2) % spotlightList.length] || PROPERTIES[2];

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
    <div id="top">
      {/* Option 3 Hero: Left-Aligned Headline over Architectural Luxury Villa + Compact Bottom Search Bar */}
      <section className="relative overflow-visible bg-[#201144]">
        <div className="relative min-h-[520px] w-full sm:min-h-[560px] lg:min-h-[600px]">
          {/* Clipped Media & Scrim Layer so dropdown menus overflow cleanly */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src={luxuryVillaImg}
              alt="Luxury modern architectural villa in Bahrain"
              className="h-full w-full object-cover object-[center_48%]"
            />
            {/* Directional Left-to-Right Deep Manzil Violet Scrim matching Option 3 Reference */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#1a0d38]/92 via-[#2b1858]/68 to-[#311d61]/25"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#191c1d]/70 to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 mx-auto flex min-h-[520px] max-w-[1280px] flex-col justify-between px-4 pt-24 pb-5 sm:min-h-[560px] sm:px-8 sm:pt-28 sm:pb-6 lg:min-h-[600px]">
            {/* Left-Aligned Architectural Headline & Interactive Quick Filters */}
            <div className="max-w-2xl">
              <div className="inline-flex flex-wrap items-center gap-1.5">
                {[
                  { label: isAr ? 'شراء' : 'Buy', action: () => onQuickFilter('sale') },
                  { label: isAr ? 'إيجار' : 'Rent', action: () => onQuickFilter('rent') },
                  { label: isAr ? 'تجاري' : 'Commercial', action: () => onQuickFilter('commercial') },
                ].map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={chip.action}
                    className="cursor-pointer rounded-full border border-white/25 bg-white/95 px-3.5 py-1 text-xs font-semibold text-[#311d61] transition-colors hover:bg-[#ffdea4] hover:text-[#261900]"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              <h1 className="text-balance mt-4 font-heading text-[clamp(2.25rem,4.4vw,3.9rem)] font-semibold leading-[1.04] tracking-[-0.03em] text-white">
                {isAr
                  ? 'اعثر على منزلك القادم في البحرين'
                  : 'Find Your Next Home in Bahrain'}
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
                {isAr
                  ? 'نربط المشترين والمستأجرين بعقارات موثوقة ووكلاء معتمدين عبر المحافظات الخمس.'
                  : 'Browse hundreds of villas and apartments for sale and rent across the Kingdom with verified listings and direct agent access.'}
              </p>
            </div>

            {/* Compact Embedded White Search Bar always anchored at the bottom */}
            <div className="mt-auto w-full max-w-4xl rounded-2xl border border-white/20 bg-white px-3.5 py-2.5 shadow-[0_24px_54px_rgba(20,10,46,0.36)] sm:px-4 sm:py-3">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                <div className="inline-flex rounded-full bg-[#f3f4f5] p-0.5">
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
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#311d61] text-white'
                            : 'text-[#494550] hover:text-[#311d61]'
                        }`}
                      >
                        <span>{tab.label}</span>
                        {tab.badge && (
                          <span
                            className={`rounded px-1 py-0.5 text-[9px] font-bold tracking-wider ${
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

                <span className="tabular-nums text-[11px] font-medium text-[#494550]">
                  {stats.listings.toLocaleString('en-US')} Live listings · {stats.areas} areas
                </span>
              </div>

              {searchMode !== 'ai' ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    onExecuteSearch();
                  }}
                  className="grid grid-cols-1 gap-2 md:grid-cols-12 md:items-end"
                >
                  {/* Property Type */}
                  <div className="md:col-span-3">
                    <label
                      htmlFor="opt3-type"
                      className="mb-1 block text-[11px] font-semibold text-[#494550]"
                    >
                      {isAr ? 'نوع العقار' : 'Type'}
                    </label>
                    <select
                      id="opt3-type"
                      value={filters.propertyType}
                      onChange={(e) =>
                        onUpdateFilters({ ...filters, propertyType: e.target.value })
                      }
                      className="h-9 w-full cursor-pointer rounded-lg bg-[#f3f4f5] px-2.5 text-xs font-medium text-[#191c1d] outline-none transition-colors hover:bg-[#edeeef]"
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

                  {/* Price */}
                  <div className="md:col-span-3">
                    <label
                      htmlFor="opt3-price"
                      className="mb-1 block text-[11px] font-semibold text-[#494550]"
                    >
                      {isAr ? 'الميزانية' : 'Price'}
                    </label>
                    <select
                      id="opt3-price"
                      value={filters.maxPrice}
                      onChange={(e) =>
                        onUpdateFilters({ ...filters, maxPrice: e.target.value })
                      }
                      className="h-9 w-full cursor-pointer rounded-lg bg-[#f3f4f5] px-2.5 text-xs font-medium text-[#191c1d] outline-none transition-colors hover:bg-[#edeeef]"
                    >
                      {priceOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Location Multi-Select */}
                  <div ref={locationRef} className="relative md:col-span-3">
                    <label className="mb-1 block text-[11px] font-semibold text-[#494550]">
                      {isAr ? 'الموقع' : 'Location'}
                    </label>
                    <button
                      type="button"
                      onClick={() => setLocationOpen((v) => !v)}
                      className="flex h-9 w-full cursor-pointer items-center justify-between gap-1.5 rounded-lg bg-[#f3f4f5] px-2.5 text-start text-xs font-medium text-[#191c1d] transition-colors hover:bg-[#edeeef]"
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-[#483579]" />
                        <span className="truncate">
                          {filters.locations.length > 0
                            ? `${filters.locations.length} areas`
                            : filters.governorate
                            ? `${filters.governorate} Gov.`
                            : isAr
                            ? 'جميع مناطق البحرين'
                            : 'All Bahrain'}
                        </span>
                      </span>
                      <ChevronDown className="h-3 w-3 shrink-0 text-[#494550]" />
                    </button>

                    {locationOpen && (
                      <div className="absolute start-0 top-full z-50 mt-2 w-full min-w-[280px] rounded-2xl border border-[#e5e7eb] bg-white p-3 shadow-2xl sm:w-80">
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

                  {/* Bedrooms + Circular Dark Search Button */}
                  <div className="flex items-end gap-2 md:col-span-3">
                    <div className="flex-1">
                      <label
                        htmlFor="opt3-beds"
                        className="mb-1 block text-[11px] font-semibold text-[#494550]"
                      >
                        {isAr ? 'الغرف' : 'Beds'}
                      </label>
                      <select
                        id="opt3-beds"
                        value={filters.bedrooms}
                        onChange={(e) =>
                          onUpdateFilters({ ...filters, bedrooms: e.target.value })
                        }
                        className="h-9 w-full cursor-pointer rounded-lg bg-[#f3f4f5] px-2.5 text-xs font-medium text-[#191c1d] outline-none transition-colors hover:bg-[#edeeef]"
                      >
                        <option value="">Any beds</option>
                        <option value="0">Studio</option>
                        <option value="1">1+ beds</option>
                        <option value="2">2+ beds</option>
                        <option value="3">3+ beds</option>
                        <option value="4">4+ beds</option>
                        <option value="5">5+ beds</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      aria-label="Search properties"
                      className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#311d61] text-white shadow-sm transition-colors hover:bg-[#483579]"
                    >
                      <Search className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              ) : (
                <div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      onExecuteAiSearch();
                    }}
                    className="flex flex-col gap-2 sm:flex-row"
                  >
                    <div className="relative flex-1">
                      <Sparkles className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#483579]" />
                      <input
                        type="text"
                        value={aiQuery}
                        onChange={(e) => onAiQueryChange(e.target.value)}
                        placeholder="Describe what you're looking for — schools, commute, family size, budget..."
                        className="h-9 w-full rounded-lg bg-[#f3f4f5] ps-9 pe-8 text-xs text-[#191c1d] outline-none focus:bg-white focus:ring-1 focus:ring-[#483579]"
                      />
                      {aiQuery && (
                        <button
                          type="button"
                          aria-label="Clear AI search"
                          onClick={() => onAiQueryChange('')}
                          className="absolute end-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#7a7581] hover:text-[#191c1d]"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                    <button
                      type="submit"
                      className="h-9 shrink-0 cursor-pointer rounded-full bg-[#311d61] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#483579]"
                    >
                      Find properties
                    </button>
                  </form>

                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    {AI_SUGGESTED_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => {
                          onAiQueryChange(prompt);
                          onExecuteAiSearch(prompt);
                        }}
                        className="cursor-pointer rounded-full border border-[#e5e7eb] bg-[#f8f9fa] px-2.5 py-0.5 text-[11px] font-medium text-[#311d61] transition-colors hover:border-[#483579] hover:bg-[#e9ddff]/50"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Option 3 Section 2: Editorial 3-Tile Spotlight Carousel + Centered 4-Stat Strip */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-balance font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl lg:text-4xl">
                {isAr
                  ? 'مساكن استثنائية مختارة في البحرين'
                  : 'Curated Residences Across Bahrain'}
              </h2>
            </div>
            <div className="lg:col-span-6 lg:ps-10">
              <p className="text-sm leading-relaxed text-[#494550] sm:text-base">
                {isAr
                  ? 'نربط المشترين والمستأجرين مباشرة بأفضل العقارات الموثوقة والوكلاء المعتمدين في المملكة.'
                  : 'We connect buyers and tenants directly with verified Bahrain listings, transparent pricing, and experienced property specialists across all five Governorates.'}
              </p>
            </div>
          </div>

          {/* 3-Tile Asymmetric Architectural Gallery matching Option 3 Reference */}
          <div className="mt-8 grid gap-5 lg:grid-cols-12">
            {/* Tile 1: Wide Spotlight Property Photo */}
            <div
              onClick={() => onSelectProperty(currentSpotlight)}
              className="group relative aspect-[16/11] cursor-pointer overflow-hidden rounded-2xl bg-[#edeeef] lg:col-span-6 lg:aspect-auto lg:min-h-[320px]"
            >
              <img
                src={currentSpotlight.thumbnail}
                alt={currentSpotlight.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191c1d]/75 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-white">
                <div>
                  <p className="text-xs font-medium text-[#ffdea4]">
                    {currentSpotlight.community}, {currentSpotlight.governorate}
                  </p>
                  <p className="mt-0.5 line-clamp-1 font-heading text-lg font-semibold">
                    {currentSpotlight.title}
                  </p>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#311d61]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>

            {/* Tile 2: Middle Preview + Price + Details Button */}
            <div className="flex flex-col justify-between lg:col-span-3">
              <div
                onClick={() => onSelectProperty(secondarySpotlight)}
                className="group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-2xl bg-[#edeeef]"
              >
                <img
                  src={secondarySpotlight.thumbnail}
                  alt={secondarySpotlight.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="pt-4">
                <p className="tabular-nums font-heading text-lg font-semibold text-[#191c1d]">
                  {secondarySpotlight.propertyFor === 'rent'
                    ? `Rent ${secondarySpotlight.price.toLocaleString('en-US')} BHD/mo`
                    : `Price from ${secondarySpotlight.price.toLocaleString('en-US')} BHD`}
                </p>
                <p className="mt-1 line-clamp-1 text-xs text-[#494550]">
                  {secondarySpotlight.community} · {secondarySpotlight.propertyType}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectProperty(secondarySpotlight)}
                  className="mt-3 w-full cursor-pointer rounded-full border border-[#e5e7eb] bg-white py-2 text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61] hover:bg-[#f8f9fa]"
                >
                  View details
                </button>
              </div>
            </div>

            {/* Tile 3: Tall Architectural Frame with < > Carousel Controls */}
            <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl bg-[#edeeef] lg:col-span-3 lg:aspect-auto lg:min-h-[320px]">
              <img
                src={tertiarySpotlight.thumbnail}
                alt={tertiarySpotlight.title}
                onClick={() => onSelectProperty(tertiarySpotlight)}
                className="h-full w-full cursor-pointer object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191c1d]/60 via-transparent to-transparent" />
              <div className="absolute end-3 top-3 flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous spotlight property"
                  onClick={() =>
                    setSpotlightIndex(
                      (i) => (i - 1 + spotlightList.length) % spotlightList.length
                    )
                  }
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#191c1d] shadow-sm transition-colors hover:bg-[#311d61] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next spotlight property"
                  onClick={() =>
                    setSpotlightIndex((i) => (i + 1) % spotlightList.length)
                  }
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#191c1d] shadow-sm transition-colors hover:bg-[#311d61] hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div
                onClick={() => onSelectProperty(tertiarySpotlight)}
                className="absolute inset-x-4 bottom-4 cursor-pointer text-white"
              >
                <p className="text-[11px] font-medium text-[#ffdea4]">
                  {tertiarySpotlight.community}
                </p>
                <p className="tabular-nums font-heading text-sm font-semibold">
                  {tertiarySpotlight.price.toLocaleString('en-US')} BHD
                  {tertiarySpotlight.propertyFor === 'rent' ? '/mo' : ''}
                </p>
              </div>
            </div>
          </div>

          {/* 4-Column Centered Bold Statistics Strip */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#e5e7eb] pt-10 text-center sm:grid-cols-4">
            {[
              {
                label: isAr ? 'إعلان نشط' : 'Live listings',
                value: stats.listings,
              },
              {
                label: isAr ? 'وكيل معتمد' : 'Expert agents',
                value: stats.agents,
              },
              {
                label: isAr ? 'وكالة عقارية' : 'Agencies',
                value: stats.agencies,
              },
              {
                label: isAr ? 'منطقة مغطاة' : 'Areas covered',
                value: stats.areas,
              },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-xs font-medium text-[#494550]">{stat.label}</p>
                <p className="tabular-nums mt-1.5 font-heading text-3xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-4xl">
                  {stat.value.toLocaleString('en-US')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
