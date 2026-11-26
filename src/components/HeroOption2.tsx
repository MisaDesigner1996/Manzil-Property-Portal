import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  MapPin,
  ChevronDown,
  Sparkles,
  Check,
  X,
  Home,
  UserCheck,
  Building2,
  Map,
  BedDouble,
  Banknote,
} from 'lucide-react';
import {
  GOVERNORATES,
  PROPERTY_TYPES,
  AI_SUGGESTED_PROMPTS,
} from '../data/manzilData';
import luxuryVillaImg from '../assets/images/luxury_bahrain_villa_1795701942602.jpg';

export interface SearchFilters {
  propertyFor: 'all' | 'sale' | 'rent';
  locations: string[];
  propertyType: string;
  bedrooms: string;
  maxPrice: string;
  governorate: string;
  category: 'all' | 'Residential' | 'Commercial';
}

interface HeroOption2Props {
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

export const HeroOption2: React.FC<HeroOption2Props> = ({
  lang,
  filters,
  onUpdateFilters,
  onExecuteSearch,
  aiQuery,
  onAiQueryChange,
  onExecuteAiSearch,
  stats,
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
    <div id="top">
      {/* Option 2 Reference Hero Header: Full-bleed Twilight Purple Sky + Luxury Bahrain Villa + Integrated Top Bar + Centered Headline + Compact Bottom Search Bar */}
      <section className="relative overflow-visible bg-white">
        <div className="relative flex min-h-[450px] w-full flex-col justify-between bg-[#27164e] sm:min-h-[500px] lg:min-h-[540px]">
          {/* Clipped Media & Scrim Layer so dropdown menus can overflow cleanly */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src={luxuryVillaImg}
              alt="Luxury contemporary villa in Bahrain with private infinity pool"
              className="h-full w-full object-cover object-[center_48%]"
            />

            {/* Subtle Manzil Violet Top Sky Scrim for Crystal-Clear Nav & Headline Contrast */}
            <div
              className="absolute inset-x-0 top-0 h-60 bg-gradient-to-b from-[#23124a]/75 via-[#311d61]/30 to-transparent sm:h-68"
              aria-hidden="true"
            />

            {/* Subtle Bottom Lawn Contrast Scrim behind Compact Search Bar */}
            <div
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#191c1d]/45 to-transparent"
              aria-hidden="true"
            />
          </div>

          {/* Centered Display Headline positioned cleanly in the open sky above the villa roofline */}
          <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-20 text-center sm:px-8 sm:pt-24">
            <h1 className="text-balance mx-auto max-w-3xl font-heading text-[clamp(2.1rem,4.3vw,3.7rem)] font-medium leading-[1.05] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(24,12,54,0.45)]">
              {isAr ? (
                'اعثر على منزلك القادم في البحرين'
              ) : (
                <>
                  Find Your Next Home
                  <br className="hidden sm:inline" /> in Bahrain
                </>
              )}
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-xs font-normal tracking-[0.01em] text-white/85 sm:text-sm">
              {isAr
                ? 'فلل فاخرة وشقق ومشاريع حصرية في جميع محافظات المملكة.'
                : 'Curated villas, waterfront residences, and investment homes across the Kingdom.'}
            </p>
          </div>

          {/* Compact White Search Bar always anchored at the bottom of the hero image */}
          <div className="relative z-20 mx-auto mt-auto w-full max-w-4xl px-4 pb-5 sm:px-8 sm:pb-6">
            <div className="rounded-2xl border border-[#e5e7eb] bg-white px-3.5 py-2.5 shadow-[0_20px_50px_rgba(24,12,54,0.22)] sm:px-4 sm:py-3">
              {/* Slim Mode Switch Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
                <div className="inline-flex rounded-lg bg-[#f3f4f5] p-0.5">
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
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-3 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#311d61] text-white shadow-xs'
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

              {/* Compact Single-Row Filter Form (Buy / Rent) */}
              {searchMode !== 'ai' ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    onExecuteSearch();
                  }}
                  className="grid grid-cols-1 gap-2 md:grid-cols-12 md:items-end"
                >
                  {/* Location */}
                  <div ref={locationRef} className="relative md:col-span-3">
                    <label className="mb-1 block text-[11px] font-semibold text-[#191c1d]">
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
                            ? 'جميع المناطق'
                            : 'Select area'}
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

                  {/* Type */}
                  <div className="md:col-span-2">
                    <label
                      htmlFor="hero-type"
                      className="mb-1 block text-[11px] font-semibold text-[#191c1d]"
                    >
                      {isAr ? 'النوع' : 'Type'}
                    </label>
                    <div className="relative flex h-9 items-center rounded-lg bg-[#f3f4f5] px-2.5">
                      <Building2 className="me-1.5 h-3.5 w-3.5 shrink-0 text-[#483579]" />
                      <select
                        id="hero-type"
                        value={filters.propertyType}
                        onChange={(e) =>
                          onUpdateFilters({ ...filters, propertyType: e.target.value })
                        }
                        className="w-full cursor-pointer bg-transparent text-xs font-medium text-[#191c1d] outline-none"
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
                  </div>

                  {/* Beds */}
                  <div className="md:col-span-2">
                    <label
                      htmlFor="hero-beds"
                      className="mb-1 block text-[11px] font-semibold text-[#191c1d]"
                    >
                      {isAr ? 'الغرف' : 'Beds'}
                    </label>
                    <div className="relative flex h-9 items-center rounded-lg bg-[#f3f4f5] px-2.5">
                      <BedDouble className="me-1.5 h-3.5 w-3.5 shrink-0 text-[#483579]" />
                      <select
                        id="hero-beds"
                        value={filters.bedrooms}
                        onChange={(e) =>
                          onUpdateFilters({ ...filters, bedrooms: e.target.value })
                        }
                        className="w-full cursor-pointer bg-transparent text-xs font-medium text-[#191c1d] outline-none"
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
                  </div>

                  {/* Price */}
                  <div className="md:col-span-3">
                    <label
                      htmlFor="hero-price"
                      className="mb-1 block text-[11px] font-semibold text-[#191c1d]"
                    >
                      {isAr ? 'السعر' : 'Price'}
                    </label>
                    <div className="relative flex h-9 items-center rounded-lg bg-[#f3f4f5] px-2.5">
                      <Banknote className="me-1.5 h-3.5 w-3.5 shrink-0 text-[#483579]" />
                      <select
                        id="hero-price"
                        value={filters.maxPrice}
                        onChange={(e) =>
                          onUpdateFilters({ ...filters, maxPrice: e.target.value })
                        }
                        className="w-full cursor-pointer bg-transparent text-xs font-medium text-[#191c1d] outline-none"
                      >
                        {priceOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Compact Dark Rounded Search Button */}
                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#191c1d] px-3 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#311d61]"
                    >
                      <Search className="h-3.5 w-3.5" />
                      <span className="whitespace-nowrap">
                        {isAr ? 'بحث' : 'Search'}
                      </span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Compact Manzil AI Beta Lifestyle Search */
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
                        placeholder="Describe your lifestyle — schools, commute, family size, budget..."
                        className="h-9 w-full rounded-lg bg-[#f3f4f5] ps-9 pe-8 text-xs text-[#191c1d] outline-none transition-colors focus:bg-white focus:ring-1 focus:ring-[#483579]"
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
                      className="h-9 shrink-0 cursor-pointer rounded-lg bg-[#483579] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#311d61]"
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
                        className="cursor-pointer rounded-md border border-[#e5e7eb] bg-[#f8f9fa] px-2.5 py-0.5 text-[11px] font-medium text-[#311d61] transition-colors hover:border-[#483579] hover:bg-[#e9ddff]/50"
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

      {/* Option 2 Asymmetric About + Bordered Statistics Cards */}
      <section className="bg-white pt-12 pb-14 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#483579]">
                {isAr ? 'منصة منزل البحرين' : 'Bahrain Real Estate'}
              </p>
            </div>

            <div className="lg:col-span-8">
              <p className="font-heading text-2xl font-medium leading-[1.25] tracking-[-0.025em] text-[#191c1d] sm:text-[1.75rem]">
                {isAr
                  ? 'تصفح مئات الفلل والشقق للبيع والإيجار في جميع أنحاء المملكة.'
                  : 'Browse hundreds of villas and apartments for sale and rent across the Kingdom.'}
              </p>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#494550] sm:text-base">
                {isAr
                  ? 'ابحث بالفلاتر الذكية أو صف أسلوب حياتك عبر منزل AI للعثور على العقار الأنسب لك في المحافظات الخمس.'
                  : 'Use smart filters or describe your lifestyle with Manzil AI to shortlist verified homes, compare details, and message listing agents directly with no middlemen.'}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  {
                    value: stats.listings,
                    label: isAr ? 'إعلان نشط' : 'Live listings',
                    icon: <Home className="h-4 w-4" />,
                  },
                  {
                    value: stats.agents,
                    label: isAr ? 'وكيل معتمد' : 'Expert agents',
                    icon: <UserCheck className="h-4 w-4" />,
                  },
                  {
                    value: stats.agencies,
                    label: isAr ? 'وكالة عقارية' : 'Agencies',
                    icon: <Building2 className="h-4 w-4" />,
                  },
                  {
                    value: stats.areas,
                    label: isAr ? 'منطقة مغطاة' : 'Areas covered',
                    icon: <Map className="h-4 w-4" />,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#e5e7eb] bg-[#f8f9fa] p-4 sm:p-5"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#e9ddff] text-[#311d61]">
                      {stat.icon}
                    </span>
                    <div className="tabular-nums mt-4 font-heading text-2xl font-bold tracking-tight text-[#191c1d] sm:text-3xl">
                      {stat.value.toLocaleString('en-US')}
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#494550]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
