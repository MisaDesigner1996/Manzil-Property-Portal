import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  MapPin,
  ChevronDown,
  Sparkles,
  Check,
  X,
  ArrowRight,
  Home,
  UserCheck,
  MessageSquare,
} from 'lucide-react';
import {
  GOVERNORATES,
  PROPERTY_TYPES,
  AI_SUGGESTED_PROMPTS,
  PROJECTS,
  Project,
} from '../data/manzilData';
import type { SearchFilters } from './HeroOption2';
import luxuryVillaImg from '../assets/images/luxury_bahrain_villa_1795701942602.jpg';

interface HeroOption4Props {
  lang: 'en' | 'ar';
  filters: SearchFilters;
  onUpdateFilters: (next: SearchFilters) => void;
  onExecuteSearch: () => void;
  aiQuery: string;
  onAiQueryChange: (q: string) => void;
  onExecuteAiSearch: (promptOverride?: string) => void;
  onQuickFilter: (forType: 'sale' | 'rent' | 'commercial') => void;
  onScrollTo: (id: string) => void;
  onOpenProject: (project: Project) => void;
  onOpenListProperty: () => void;
}

export const HeroOption4: React.FC<HeroOption4Props> = ({
  lang,
  filters,
  onUpdateFilters,
  onExecuteSearch,
  aiQuery,
  onAiQueryChange,
  onExecuteAiSearch,
  onQuickFilter,
  onScrollTo,
  onOpenProject,
  onOpenListProperty,
}) => {
  const [activeTab, setActiveTab] = useState<'rent' | 'buy' | 'commercial' | 'projects' | 'agents' | 'ai'>('buy');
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
  const featuredProject = PROJECTS[0];

  const handleTabClick = (tabId: typeof activeTab) => {
    setActiveTab(tabId);
    if (tabId === 'buy') {
      onUpdateFilters({ ...filters, propertyFor: 'sale', category: 'all', maxPrice: '' });
    } else if (tabId === 'rent') {
      onUpdateFilters({ ...filters, propertyFor: 'rent', category: 'all', maxPrice: '' });
    } else if (tabId === 'commercial') {
      onUpdateFilters({ ...filters, propertyFor: 'all', category: 'Commercial', maxPrice: '' });
    } else if (tabId === 'projects') {
      onScrollTo('new-projects');
    } else if (tabId === 'agents') {
      onScrollTo('agents');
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
    filters.propertyFor === 'rent' || activeTab === 'rent'
      ? [
          { value: '', label: 'Price' },
          { value: '600', label: 'Up to 600 BHD/mo' },
          { value: '1000', label: 'Up to 1,000 BHD/mo' },
          { value: '1500', label: 'Up to 1,500 BHD/mo' },
          { value: '2500', label: 'Up to 2,500 BHD/mo' },
        ]
      : [
          { value: '', label: 'Price' },
          { value: '75000', label: 'Up to 75,000 BHD' },
          { value: '120000', label: 'Up to 120,000 BHD' },
          { value: '200000', label: 'Up to 200,000 BHD' },
          { value: '350000', label: 'Up to 350,000 BHD' },
        ];

  return (
    <div id="top" className="bg-white">
      {/* 1. Full-Bleed Dark Twilight Architectural Search Hero (Option 4 Reference) */}
      <section className="relative overflow-hidden bg-[#170c33] py-12 sm:py-16 lg:py-20">
        <img
          src={luxuryVillaImg}
          alt="Luxury Bahrain waterfront residence at twilight"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#170c33]/85 via-[#25144f]/70 to-[#170c33]/92"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-8">
          <h1 className="text-balance font-heading text-[clamp(2rem,4.3vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
            {isAr
              ? 'ابحث عن منزلك القادم في البحرين'
              : 'Your Bahrain home search starts here'}
          </h1>
          <p className="mt-2.5 text-sm font-medium text-white/85 sm:text-base">
            {isAr
              ? 'تصفح مئات الفلل والشقق للبيع والإيجار في جميع أنحاء المملكة.'
              : 'Find properties to rent, buy or invest across the Kingdom.'}
          </p>

          {/* Floating Centered Tab Switcher Pill */}
          <div className="mt-7 flex justify-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full bg-white p-1.5 shadow-xl">
              {[
                { id: 'rent' as const, label: isAr ? 'إيجار' : 'Rent' },
                { id: 'buy' as const, label: isAr ? 'شراء' : 'Buy' },
                { id: 'commercial' as const, label: isAr ? 'تجاري' : 'Commercial' },
                { id: 'projects' as const, label: isAr ? 'مشاريع جديدة' : 'New Projects' },
                { id: 'agents' as const, label: isAr ? 'الوكلاء' : 'Agents' },
                { id: 'ai' as const, label: 'Manzil AI', badge: 'BETA' },
              ].map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabClick(tab.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#e9ddff] text-[#311d61]'
                        : 'text-[#494550] hover:bg-[#f3f4f5] hover:text-[#191c1d]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span className="rounded bg-[#311d61] px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-[#ffdea4]">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Wide Crisp White Search Console Box */}
          <div className="mt-4 rounded-2xl border border-white/15 bg-white p-4 text-start shadow-[0_24px_60px_rgba(12,6,28,0.45)] sm:p-5">
            {activeTab === 'ai' ? (
              <div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    onExecuteAiSearch();
                  }}
                  className="flex flex-col gap-2.5 sm:flex-row"
                >
                  <div className="relative flex-1">
                    <Sparkles className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#483579]" />
                    <input
                      type="text"
                      value={aiQuery}
                      onChange={(e) => onAiQueryChange(e.target.value)}
                      placeholder="Describe your lifestyle — e.g. 3 bed villa near schools in Saar..."
                      className="h-11 w-full rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] ps-10 pe-9 text-xs text-[#191c1d] outline-none focus:border-[#483579] focus:bg-white sm:text-sm"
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
                    className="h-11 shrink-0 cursor-pointer rounded-xl bg-[#311d61] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#483579] sm:text-sm"
                  >
                    Find properties
                  </button>
                </form>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold text-[#494550]">
                    Try:
                  </span>
                  {AI_SUGGESTED_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => {
                        onAiQueryChange(prompt);
                        onExecuteAiSearch(prompt);
                      }}
                      className="cursor-pointer rounded-full border border-[#e5e7eb] bg-[#f8f9fa] px-3 py-1 text-xs font-medium text-[#311d61] hover:border-[#483579] hover:bg-[#e9ddff]/50"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onExecuteSearch();
                }}
              >
                {/* Top Search Bar + Primary Button */}
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <div ref={locationRef} className="relative flex-1">
                    <button
                      type="button"
                      onClick={() => setLocationOpen((v) => !v)}
                      className="flex h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] px-3.5 text-start text-xs font-medium text-[#191c1d] transition-colors hover:border-[#483579]/40 hover:bg-white sm:text-sm"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <Search className="h-4 w-4 shrink-0 text-[#483579]" />
                        <span className="truncate text-[#494550]">
                          {filters.locations.length > 0
                            ? filters.locations.join(', ')
                            : filters.governorate
                            ? `${filters.governorate} Governorate`
                            : isAr
                            ? 'المدينة، المنطقة أو المشروع في البحرين'
                            : 'City, community or building in Bahrain'}
                        </span>
                      </span>
                      <ChevronDown className="h-4 w-4 shrink-0 text-[#494550]" />
                    </button>

                    {locationOpen && (
                      <div className="absolute start-0 top-full z-50 mt-2 w-full min-w-[290px] rounded-2xl border border-[#e5e7eb] bg-white p-3 shadow-2xl sm:w-96">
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

                  <button
                    type="submit"
                    className="h-11 shrink-0 cursor-pointer rounded-xl bg-[#311d61] px-7 text-xs font-semibold text-white transition-colors hover:bg-[#483579] sm:text-sm"
                  >
                    {isAr ? 'بحث' : 'Search'}
                  </button>
                </div>

                {/* Secondary Clean Inline Filter Chips Row */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <select
                    aria-label="Property type"
                    value={filters.propertyType}
                    onChange={(e) =>
                      onUpdateFilters({ ...filters, propertyType: e.target.value })
                    }
                    className="h-9 cursor-pointer rounded-lg border border-[#e5e7eb] bg-white px-3 text-xs font-medium text-[#191c1d] outline-none hover:border-[#483579]/50"
                  >
                    <option value="">Property type</option>
                    {PROPERTY_TYPES.map((pt) => (
                      <option key={pt.type} value={pt.type}>
                        {pt.label}
                      </option>
                    ))}
                    <option value="Duplex">Duplex</option>
                  </select>

                  <select
                    aria-label="Bedrooms"
                    value={filters.bedrooms}
                    onChange={(e) =>
                      onUpdateFilters({ ...filters, bedrooms: e.target.value })
                    }
                    className="h-9 cursor-pointer rounded-lg border border-[#e5e7eb] bg-white px-3 text-xs font-medium text-[#191c1d] outline-none hover:border-[#483579]/50"
                  >
                    <option value="">Beds &amp; Baths</option>
                    <option value="0">Studio</option>
                    <option value="1">1+ beds</option>
                    <option value="2">2+ beds</option>
                    <option value="3">3+ beds</option>
                    <option value="4">4+ beds</option>
                    <option value="5">5+ beds</option>
                  </select>

                  <select
                    aria-label="Price"
                    value={filters.maxPrice}
                    onChange={(e) =>
                      onUpdateFilters({ ...filters, maxPrice: e.target.value })
                    }
                    className="h-9 cursor-pointer rounded-lg border border-[#e5e7eb] bg-white px-3 text-xs font-medium text-[#191c1d] outline-none hover:border-[#483579]/50"
                  >
                    {priceOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() =>
                      onQuickFilter(
                        filters.category === 'Commercial' ? 'sale' : 'commercial'
                      )
                    }
                    className={`h-9 cursor-pointer rounded-lg border px-3 text-xs font-semibold transition-colors ${
                      filters.category === 'Commercial'
                        ? 'border-[#311d61] bg-[#e9ddff] text-[#311d61]'
                        : 'border-[#e5e7eb] bg-white text-[#494550] hover:border-[#483579]/50'
                    }`}
                  >
                    {filters.category === 'Commercial' ? 'Commercial ✓' : 'Residential'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('ai')}
                    className="ms-auto inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#e9ddff]/70 px-3 text-xs font-semibold text-[#311d61] hover:bg-[#e9ddff]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Ask Manzil AI</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 2. Featured New Project Strip directly below Hero (Marassi Shores Residences) */}
      <div className="mx-auto max-w-[1280px] px-4 pt-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e5e7eb] bg-white px-5 py-3.5 shadow-xs">
          <div className="flex items-center gap-4">
            <img
              src={featuredProject.image}
              alt={featuredProject.name}
              className="h-11 w-16 rounded-lg object-cover"
            />
            <div>
              <p className="font-heading text-sm font-semibold text-[#191c1d]">
                {featuredProject.name}{' '}
                <span className="font-normal text-[#494550]">
                  by {featuredProject.developer}
                </span>
              </p>
              <p className="tabular-nums text-xs text-[#494550]">
                {featuredProject.location} · Price from{' '}
                {featuredProject.priceFrom.toLocaleString('en-US')} BHD · Handover{' '}
                {featuredProject.handover}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenProject(featuredProject)}
            className="cursor-pointer rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] px-4 py-2 text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61] hover:bg-[#e9ddff]/40"
          >
            Learn more
          </button>
        </div>
      </div>

      {/* 3. Deep Manzil Purple List Property + How Manzil Works Banner */}
      <div className="mx-auto max-w-[1280px] px-4 pt-5 pb-6 sm:px-8">
        <div className="grid items-center gap-6 rounded-2xl bg-[#311d61] p-6 text-white sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-heading text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
              {isAr
                ? 'هل لديك عقار للبيع أو الإيجار؟'
                : 'Have a property to rent or sell today?'}
            </h2>
            <p className="mt-1.5 text-xs text-white/80 sm:text-sm">
              {isAr
                ? 'أعلن مع منزل وتواصل مع مشترين ومستأجرين موثوقين في البحرين.'
                : 'List with Manzil and reach verified buyers and tenants across Bahrain.'}
            </p>
            <button
              type="button"
              onClick={onOpenListProperty}
              className="mt-4 inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-white px-5 text-xs font-semibold text-[#311d61] shadow-sm transition-colors hover:bg-[#ffdea4] hover:text-[#261900]"
            >
              <span>{isAr ? 'أدرج عقارك' : 'Get Started'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
            {[
              {
                icon: <Home className="h-4 w-4 text-[#311d61]" />,
                title: 'Search & filter',
                sub: 'Smart filters & AI',
              },
              {
                icon: <UserCheck className="h-4 w-4 text-[#311d61]" />,
                title: 'Shortlist & compare',
                sub: 'Save & verify specs',
              },
              {
                icon: <MessageSquare className="h-4 w-4 text-[#311d61]" />,
                title: 'Talk to the agent',
                sub: 'Direct WhatsApp & call',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl bg-white p-3.5 text-[#191c1d] shadow-xs"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e9ddff]">
                  {item.icon}
                </span>
                <div>
                  <p className="font-heading text-xs font-semibold text-[#191c1d]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#494550]">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
