import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Building2,
  Home,
  Warehouse,
  Crown,
  Briefcase,
  Mountain,
  Search,
  Heart,
  MessageSquare,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  Phone,
  MessageCircle,
  Award,
  SlidersHorizontal,
  X,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroOption1 } from './components/HeroOption1';
import { HeroOption2, SearchFilters } from './components/HeroOption2';
import { HeroOption3 } from './components/HeroOption3';
import { HeroOption4 } from './components/HeroOption4';
import {
  Option3GovernorateSpotlight,
  Option3HowItWorksAccordion,
  Option3AgentsSlider,
  Option3ListPropertyBanner,
} from './components/Option3Sections';
import {
  Option4MarketSnapshot,
  Option4TopCommunities,
  Option4MortgagePreApproval,
  Option4PartnerAgencies,
  Option4ManzilAiBanner,
  Option4ExploreDirectory,
} from './components/Option4Sections';
import { PropertyCard } from './components/PropertyCard';
import {
  PropertyDetailModal,
  SavedPropertiesModal,
  MortgageCalculatorModal,
  ListPropertyModal,
  AgenciesModal,
  ProjectModal,
} from './components/Modals';
import {
  PROPERTIES,
  AGENTS,
  PROJECTS,
  GOVERNORATES,
  PROPERTY_TYPES,
  AGENCIES,
  BASE_LIVE_LISTINGS_COUNT,
  Property,
  Project,
  parseManzilAiQuery,
} from './data/manzilData';

const INITIAL_FILTERS: SearchFilters = {
  propertyFor: 'all',
  locations: [],
  propertyType: '',
  bedrooms: '',
  maxPrice: '',
  governorate: '',
  category: 'all',
};

const TYPE_ICONS: Record<string, React.ReactNode> = {
  Apartment: <Building2 className="h-5 w-5" />,
  Villa: <Home className="h-5 w-5" />,
  Townhouse: <Warehouse className="h-5 w-5" />,
  Penthouse: <Crown className="h-5 w-5" />,
  Office: <Briefcase className="h-5 w-5" />,
  Land: <Mountain className="h-5 w-5" />,
};

export default function App() {
  const [designOption, setDesignOption] = useState<'option1' | 'option2' | 'option3' | 'option4'>('option4');
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [activeNav, setActiveNav] = useState('');
  const [properties, setProperties] = useState<Property[]>(PROPERTIES);
  const [filters, setFilters] = useState<SearchFilters>(INITIAL_FILTERS);
  const [hasActiveSearch, setHasActiveSearch] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiMatchIds, setAiMatchIds] = useState<number[] | null>(null);
  const [aiSummary, setAiSummary] = useState('');
  const [selectedAgentId, setSelectedAgentId] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'newest' | 'priceAsc' | 'priceDesc'>('newest');

  const [savedIds, setSavedIds] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem('manzil_saved_ids');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('manzil_saved_ids', JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  const [featuredTab, setFeaturedTab] = useState<'all' | 'rent' | 'sale'>('all');
  const [showAllFeatured, setShowAllFeatured] = useState(false);
  const [showAllRecent, setShowAllRecent] = useState(false);
  const [showAllAgents, setShowAllAgents] = useState(false);

  const [activeProperty, setActiveProperty] = useState<Property | null>(null);
  const [savedOpen, setSavedOpen] = useState(false);
  const [mortgageOpen, setMortgageOpen] = useState(false);
  const [mortgageInitialPrice, setMortgageInitialPrice] = useState(185000);
  const [listPropertyOpen, setListPropertyOpen] = useState(false);
  const [agenciesOpen, setAgenciesOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const resultsRef = useRef<HTMLDivElement>(null);
  const recentRailRef = useRef<HTMLDivElement>(null);
  const agentsRailRef = useRef<HTMLDivElement>(null);

  const isAr = lang === 'ar';

  useEffect(() => {
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.documentElement.lang = isAr ? 'ar' : 'en';
  }, [isAr]);

  const toggleSave = (id: number) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const stats = useMemo(() => {
    const addedCount = properties.length - PROPERTIES.length;
    const totalAreas = GOVERNORATES.reduce((acc, g) => acc + g.areas.length, 0);
    return {
      listings: BASE_LIVE_LISTINGS_COUNT + addedCount,
      agents: AGENTS.length,
      agencies: AGENCIES.length,
      areas: totalAreas,
    };
  }, [properties]);

  const searchResults = useMemo(() => {
    let list = [...properties];

    if (aiMatchIds !== null) {
      const orderMap = new Map(aiMatchIds.map((id, i) => [id, i]));
      list = list
        .filter((p) => orderMap.has(p.id))
        .sort((a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999));
      return list;
    }

    if (selectedAgentId !== null) {
      list = list.filter((p) => p.agent.id === selectedAgentId);
    }

    if (filters.propertyFor !== 'all') {
      list = list.filter((p) => p.propertyFor === filters.propertyFor);
    }

    if (filters.category !== 'all') {
      list = list.filter((p) => p.propertyCategory === filters.category);
    }

    if (filters.locations.length > 0) {
      list = list.filter((p) =>
        filters.locations.some((loc) =>
          p.community.toLowerCase().includes(loc.toLowerCase().split(',')[0])
        )
      );
    }

    if (filters.governorate) {
      list = list.filter((p) => p.governorate === filters.governorate);
    }

    if (filters.propertyType) {
      list = list.filter((p) => p.propertyType === filters.propertyType);
    }

    if (filters.bedrooms !== '') {
      const minBeds = Number(filters.bedrooms);
      list = list.filter((p) =>
        minBeds === 0 ? p.bedroom <= 1 : p.bedroom >= minBeds
      );
    }

    if (filters.maxPrice !== '') {
      const maxP = Number(filters.maxPrice);
      list = list.filter((p) => p.price <= maxP);
    }

    if (sortBy === 'priceAsc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceDesc') {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort((a, b) => b.id - a.id);
    }

    return list;
  }, [properties, filters, aiMatchIds, selectedAgentId, sortBy]);

  const featuredProperties = useMemo(() => {
    const base = properties.filter((p) => p.isFeatured);
    const byTab =
      featuredTab === 'all'
        ? base
        : base.filter((p) => p.propertyFor === featuredTab);
    const limit = designOption === 'option1' ? 4 : 6;
    return showAllFeatured ? byTab : byTab.slice(0, limit);
  }, [properties, featuredTab, showAllFeatured, designOption]);

  const recentProperties = useMemo(
    () => properties.filter((p) => p.isRecent),
    [properties]
  );

  const savedProperties = useMemo(
    () => properties.filter((p) => savedIds.includes(p.id)),
    [properties, savedIds]
  );

  const scrollToSection = (id: string) => {
    setActiveNav(id === 'new-projects' ? 'projects' : id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToResults = () => {
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleExecuteSearch = () => {
    setAiMatchIds(null);
    setAiSummary('');
    setSelectedAgentId(null);
    setHasActiveSearch(true);
    scrollToResults();
  };

  const handleExecuteAiSearch = (promptOverride?: string) => {
    const query = (promptOverride ?? aiQuery).trim();
    if (!query) return;
    const { matched, summary } = parseManzilAiQuery(query, properties);
    setFilters(INITIAL_FILTERS);
    setSelectedAgentId(null);
    setAiMatchIds(matched.map((m) => m.id));
    setAiSummary(summary);
    setHasActiveSearch(true);
    scrollToResults();
  };

  const handleQuickFilter = (forType: 'sale' | 'rent' | 'commercial') => {
    setActiveNav(forType === 'sale' ? 'buy' : forType);
    setAiMatchIds(null);
    setAiSummary('');
    setSelectedAgentId(null);
    if (forType === 'commercial') {
      setFilters({
        ...INITIAL_FILTERS,
        category: 'Commercial',
      });
    } else {
      setFilters({
        ...INITIAL_FILTERS,
        propertyFor: forType,
      });
    }
    setHasActiveSearch(true);
    scrollToResults();
  };

  const handleTypeSelect = (type: string) => {
    setAiMatchIds(null);
    setAiSummary('');
    setSelectedAgentId(null);
    setFilters({
      ...INITIAL_FILTERS,
      propertyType: type,
    });
    setHasActiveSearch(true);
    scrollToResults();
  };

  const handleGovernorateSelect = (govKey: string) => {
    setAiMatchIds(null);
    setAiSummary('');
    setSelectedAgentId(null);
    setFilters({
      ...INITIAL_FILTERS,
      governorate: govKey,
    });
    setHasActiveSearch(true);
    scrollToResults();
  };

  const handleAgentSelect = (agentId: number) => {
    setAiMatchIds(null);
    setAiSummary('');
    setFilters(INITIAL_FILTERS);
    setSelectedAgentId(agentId);
    setHasActiveSearch(true);
    scrollToResults();
  };

  const resetSearch = () => {
    setActiveNav('');
    setFilters(INITIAL_FILTERS);
    setAiMatchIds(null);
    setAiSummary('');
    setSelectedAgentId(null);
    setHasActiveSearch(false);
  };

  const scrollRail = (
    ref: React.RefObject<HTMLDivElement | null>,
    dir: 'left' | 'right'
  ) => {
    if (!ref.current) return;
    const amount = dir === 'left' ? -380 : 380;
    ref.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  const handlePublishProperty = (newProp: Property) => {
    setProperties((prev) => [newProp, ...prev]);
  };

  const switchDesign = (opt: 'option1' | 'option2' | 'option3' | 'option4') => {
    setDesignOption(opt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white pb-16 text-[#191c1d]">
      {/* 1. Modern, Professional Official Manzil Header */}
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
        savedCount={savedIds.length}
        onOpenSaved={() => setSavedOpen(true)}
        onOpenMortgage={() => {
          setActiveNav('mortgage');
          setMortgageInitialPrice(185000);
          setMortgageOpen(true);
        }}
        onOpenAgencies={() => {
          setActiveNav('agencies');
          setAgenciesOpen(true);
        }}
        onOpenListProperty={() => setListPropertyOpen(true)}
        onQuickFilter={handleQuickFilter}
        onScrollTo={scrollToSection}
        activeNav={activeNav}
        overlayMode={designOption === 'option2' || designOption === 'option3'}
        option3Glass={designOption === 'option3'}
      />

      <main>
        {/* 2 & 3. Hero Section (Option 1, 2, 3, or 4) + Manzil AI Beta + Dynamic Stats */}
        {designOption === 'option1' ? (
          <HeroOption1
            lang={lang}
            filters={filters}
            onUpdateFilters={setFilters}
            onExecuteSearch={handleExecuteSearch}
            aiQuery={aiQuery}
            onAiQueryChange={setAiQuery}
            onExecuteAiSearch={handleExecuteAiSearch}
            stats={stats}
            onExploreClick={() => scrollToSection('featured-properties')}
          />
        ) : designOption === 'option2' ? (
          <HeroOption2
            lang={lang}
            filters={filters}
            onUpdateFilters={setFilters}
            onExecuteSearch={handleExecuteSearch}
            aiQuery={aiQuery}
            onAiQueryChange={setAiQuery}
            onExecuteAiSearch={handleExecuteAiSearch}
            stats={stats}
            onExploreClick={() => scrollToSection('featured-properties')}
          />
        ) : designOption === 'option3' ? (
          <HeroOption3
            lang={lang}
            filters={filters}
            onUpdateFilters={setFilters}
            onExecuteSearch={handleExecuteSearch}
            aiQuery={aiQuery}
            onAiQueryChange={setAiQuery}
            onExecuteAiSearch={handleExecuteAiSearch}
            stats={stats}
            onQuickFilter={handleQuickFilter}
            onSelectProperty={setActiveProperty}
          />
        ) : (
          <HeroOption4
            lang={lang}
            filters={filters}
            onUpdateFilters={setFilters}
            onExecuteSearch={handleExecuteSearch}
            aiQuery={aiQuery}
            onAiQueryChange={setAiQuery}
            onExecuteAiSearch={handleExecuteAiSearch}
            onQuickFilter={handleQuickFilter}
            onScrollTo={scrollToSection}
            onOpenProject={setActiveProject}
            onOpenListProperty={() => setListPropertyOpen(true)}
          />
        )}

        {/* Interactive Filtered Results Section */}
        {hasActiveSearch && (
          <section
            ref={resultsRef}
            className="border-y border-[#e5e7eb] bg-[#f8f9fa] py-12"
          >
            <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#483579]">
                    {aiSummary ? (
                      <>
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Manzil AI Results</span>
                      </>
                    ) : (
                      <>
                        <SlidersHorizontal className="h-3.5 w-3.5" />
                        <span>Filtered Portfolio</span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-1 font-heading text-2xl font-bold text-[#191c1d]">
                    {aiSummary
                      ? aiSummary
                      : selectedAgentId
                      ? `Listings by ${
                          AGENTS.find((a) => a.id === selectedAgentId)?.name || 'Agent'
                        }`
                      : `${searchResults.length} ${
                          searchResults.length === 1 ? 'property' : 'properties'
                        } found`}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    aria-label="Sort search results"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="h-10 cursor-pointer rounded-xl border border-[#e5e7eb] bg-white px-3 text-xs font-semibold text-[#191c1d] outline-none"
                  >
                    <option value="newest">Newest</option>
                    <option value="priceAsc">Price: Low to High</option>
                    <option value="priceDesc">Price: High to Low</option>
                  </select>

                  <button
                    type="button"
                    onClick={resetSearch}
                    className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-white px-4 text-xs font-semibold text-[#311d61] hover:bg-[#f3f4f5]"
                  >
                    <X className="h-3.5 w-3.5" />
                    Clear filters
                  </button>
                </div>
              </div>

              {searchResults.length === 0 ? (
                <div className="mt-8 rounded-2xl border border-[#e5e7eb] bg-white p-10 text-center">
                  <p className="font-heading text-lg font-bold text-[#191c1d]">
                    No properties match your current filters
                  </p>
                  <p className="mt-1 text-sm text-[#494550]">
                    Try widening your budget, selecting another area in Bahrain, or clearing filters.
                  </p>
                  <button
                    type="button"
                    onClick={resetSearch}
                    className="mt-5 cursor-pointer rounded-full bg-[#311d61] px-6 py-2.5 text-sm font-semibold text-white"
                  >
                    Reset all filters
                  </button>
                </div>
              ) : (
                <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {searchResults.map((prop) => (
                    <PropertyCard
                      key={prop.id}
                      property={prop}
                      isSaved={savedIds.includes(prop.id)}
                      onToggleSave={toggleSave}
                      onSelect={setActiveProperty}
                      variant="compact"
                      designOption={designOption}
                      lang={lang}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Option 3 places Governorate Spotlight right after Stats matching Reference */}
        {designOption === 'option3' && (
          <Option3GovernorateSpotlight
            lang={lang}
            onSelectGovernorate={handleGovernorateSelect}
          />
        )}

        {/* Option 4 Marketplace Overview, Top Communities & Mortgage Pre-Approval */}
        {designOption === 'option4' && (
          <>
            <Option4MarketSnapshot
              lang={lang}
              stats={stats}
              onQuickFilter={handleQuickFilter}
              onScrollTo={scrollToSection}
            />
            <Option4TopCommunities
              onSelectArea={(area) => {
                setAiMatchIds(null);
                setAiSummary('');
                setSelectedAgentId(null);
                setFilters({ ...INITIAL_FILTERS, locations: [area] });
                setHasActiveSearch(true);
                scrollToResults();
              }}
              onSelectGovernorate={handleGovernorateSelect}
            />
            <Option4MortgagePreApproval
              onOpenMortgage={(price) => {
                setMortgageInitialPrice(price);
                setMortgageOpen(true);
              }}
            />
          </>
        )}

        {/* 4. Browse by Property Type */}
        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl">
                  {isAr ? 'تصفح حسب نوع العقار' : 'Browse by property type'}
                </h2>
                <p className="mt-1.5 text-sm text-[#494550] sm:text-base">
                  {isAr ? 'ابدأ بما تبحث عنه' : 'Start with what you are looking for'}
                </p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {PROPERTY_TYPES.map((item) => {
                const count = properties.filter(
                  (p) => p.propertyType === item.type
                ).length;
                const active = hasActiveSearch && filters.propertyType === item.type;

                return (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => handleTypeSelect(item.type)}
                    className={`group flex cursor-pointer flex-col items-start justify-between rounded-2xl border p-5 text-start transition-all duration-150 ${
                      active
                        ? 'border-[#311d61] bg-[#e9ddff]/40'
                        : 'border-[#e5e7eb] bg-[#f8f9fa] hover:-translate-y-0.5 hover:border-[#483579]/40 hover:bg-white hover:shadow-md'
                    }`}
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e9ddff] text-[#311d61] transition-colors group-hover:bg-[#311d61] group-hover:text-white">
                      {TYPE_ICONS[item.type]}
                    </span>
                    <div className="mt-5">
                      <p className="font-heading text-sm font-semibold text-[#191c1d]">
                        {isAr ? item.arLabel : item.label}
                      </p>
                      <p className="tabular-nums mt-0.5 text-xs text-[#494550]">
                        {count > 0 ? `${count} featured` : 'Explore listings'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Featured Properties (2-Column in Option 1, 3-Column in Option 2 & Option 3) */}
        <section
          id="featured-properties"
          className={`${
            designOption === 'option1' ? 'bg-[#f3f4f5]' : 'bg-white'
          } py-14 sm:py-18`}
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl lg:text-4xl">
                  {isAr ? 'العقارات المميزة' : 'Featured properties'}
                </h2>
                <p className="mt-2 text-sm text-[#494550] sm:text-base">
                  {isAr
                    ? 'عقارات مختارة بعناية من محفظتنا'
                    : 'Hand-picked listings from our portfolio'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex rounded-xl border border-[#e5e7eb] bg-white p-1">
                  {[
                    { id: 'all' as const, label: 'All' },
                    { id: 'rent' as const, label: 'To rent' },
                    { id: 'sale' as const, label: 'For sale' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFeaturedTab(tab.id)}
                      className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        featuredTab === tab.id
                          ? 'bg-[#311d61] text-white'
                          : 'text-[#494550] hover:text-[#311d61]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowAllFeatured((v) => !v)}
                  className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[#e5e7eb] bg-white px-4 text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61] whitespace-nowrap"
                >
                  <span>{showAllFeatured ? 'Show fewer' : 'View all'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div
              className={`mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 ${
                designOption === 'option2' ||
                designOption === 'option3' ||
                designOption === 'option4'
                  ? 'lg:grid-cols-3'
                  : ''
              }`}
            >
              {featuredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  isSaved={savedIds.includes(property.id)}
                  onToggleSave={toggleSave}
                  onSelect={setActiveProperty}
                  variant="featured"
                  designOption={designOption}
                  lang={lang}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 6. How Manzil Works (Integrated in Hero Banner on Option 4) */}
        {designOption === 'option3' ? (
          <Option3HowItWorksAccordion
            lang={lang}
            onOpenSaved={() => setSavedOpen(true)}
            onScrollTo={scrollToSection}
            onOpenMortgage={() => {
              setMortgageInitialPrice(185000);
              setMortgageOpen(true);
            }}
          />
        ) : designOption === 'option4' ? (
          <Option4PartnerAgencies onOpenAgencies={() => setAgenciesOpen(true)} />
        ) : (
          <section className="bg-white py-14 sm:py-16">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
              <div
                className={
                  designOption === 'option2'
                    ? 'rounded-3xl border border-[#e5e7eb] bg-[#f3f4f5] p-6 sm:p-10 lg:p-12'
                    : ''
                }
              >
                <div
                  className={
                    designOption === 'option2'
                      ? 'flex flex-wrap items-end justify-between gap-4'
                      : 'mx-auto max-w-2xl text-center'
                  }
                >
                  <div>
                    <h2 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl">
                      {isAr ? 'كيف يعمل منزل' : 'How Manzil works'}
                    </h2>
                    <p className="mt-2 text-sm text-[#494550] sm:text-base">
                      {isAr
                        ? 'من البحث إلى استلام المفاتيح في ثلاث خطوات بسيطة'
                        : 'From search to keys in three simple steps'}
                    </p>
                  </div>

                  {designOption === 'option2' && (
                    <button
                      type="button"
                      onClick={() => scrollToSection('featured-properties')}
                      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#e5e7eb] bg-white px-4 text-xs font-semibold text-[#191c1d] hover:border-[#311d61] hover:text-[#311d61]"
                    >
                      <span>Explore All</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                  {[
                    {
                      num: '01',
                      icon: <Search className="h-6 w-6" />,
                      title: 'Search & filter',
                      desc: 'Use smart filters or describe what you want and let Manzil AI find the match.',
                      cta: 'Start Search',
                      featured: false,
                      onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
                    },
                    {
                      num: '02',
                      icon: <Heart className="h-6 w-6" />,
                      title: 'Shortlist & compare',
                      desc: 'Save favourites, view photos and maps, and check verified details.',
                      cta: 'View Saved',
                      featured: true,
                      onClick: () => setSavedOpen(true),
                    },
                    {
                      num: '03',
                      icon: <MessageSquare className="h-6 w-6" />,
                      title: 'Talk to the agent',
                      desc: 'Send an enquiry or WhatsApp the listing agent directly, no middlemen.',
                      cta: 'Meet Agents',
                      featured: false,
                      onClick: () => scrollToSection('agents'),
                    },
                  ].map((step) => (
                    <div
                      key={step.num}
                      className={`flex flex-col justify-between rounded-2xl border border-[#e5e7eb] p-7 ${
                        designOption === 'option2' ? 'bg-white' : 'bg-[#f8f9fa]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#311d61] text-white">
                            {step.icon}
                          </span>
                          <span className="tabular-nums font-heading text-3xl font-bold text-[#483579]/25">
                            {step.num}
                          </span>
                        </div>
                        <h3 className="mt-6 font-heading text-lg font-semibold text-[#191c1d]">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#494550]">
                          {step.desc}
                        </p>
                      </div>

                      {designOption === 'option2' && (
                        <button
                          type="button"
                          onClick={step.onClick}
                          className={`mt-6 inline-flex h-10 w-fit cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold transition-colors ${
                            step.featured
                              ? 'bg-[#311d61] text-white hover:bg-[#483579]'
                              : 'border border-[#e5e7eb] bg-white text-[#191c1d] hover:border-[#311d61] hover:text-[#311d61]'
                          }`}
                        >
                          <span>{step.cta}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 7. Recently Added */}
        <section className="bg-[#f8f9fa] py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[#191c1d] sm:text-3xl">
                  {isAr ? 'أضيف حديثاً' : 'Recently added'}
                </h2>
                <p className="mt-1.5 text-sm text-[#494550] sm:text-base">
                  {isAr
                    ? 'جديد في السوق هذا الأسبوع'
                    : 'Fresh on the market this week'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!showAllRecent && (
                  <>
                    <button
                      type="button"
                      onClick={() => scrollRail(recentRailRef, 'left')}
                      aria-label="Scroll recently added left"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#191c1d] hover:border-[#311d61]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollRail(recentRailRef, 'right')}
                      aria-label="Scroll recently added right"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#191c1d] hover:border-[#311d61]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setShowAllRecent((v) => !v)}
                  className="ms-2 inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-[#311d61] hover:underline whitespace-nowrap"
                >
                  <span>{showAllRecent ? 'Carousel view' : 'View all'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {showAllRecent ? (
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {recentProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    isSaved={savedIds.includes(property.id)}
                    onToggleSave={toggleSave}
                    onSelect={setActiveProperty}
                    variant="compact"
                    designOption={designOption}
                    lang={lang}
                  />
                ))}
              </div>
            ) : (
              <div
                ref={recentRailRef}
                className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
              >
                {recentProperties.map((property) => (
                  <div
                    key={property.id}
                    className="w-[88%] flex-none snap-start sm:w-[48%] lg:w-[32%]"
                  >
                    <PropertyCard
                      property={property}
                      isSaved={savedIds.includes(property.id)}
                      onToggleSave={toggleSave}
                      onSelect={setActiveProperty}
                      variant="compact"
                      designOption={designOption}
                      lang={lang}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 8. New Projects */}
        <section id="new-projects" className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[#191c1d] sm:text-3xl">
                  {isAr ? 'مشاريع جديدة' : 'New projects'}
                </h2>
                <p className="mt-1.5 text-sm text-[#494550] sm:text-base">
                  {isAr
                    ? 'مشاريع قيد الإنشاء ومطلقة حديثاً'
                    : 'Off-plan and newly launched developments'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(PROJECTS[0])}
                className="inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-[#311d61] hover:underline whitespace-nowrap"
              >
                <span>View all</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 grid gap-6">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  className="group grid cursor-pointer overflow-hidden rounded-3xl border border-[#e5e7eb] bg-[#f8f9fa] transition-all duration-200 hover:border-[#483579]/35 hover:shadow-lg lg:grid-cols-12"
                >
                  <div className="relative min-h-[260px] overflow-hidden bg-[#311d61] lg:col-span-6">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#311d61]/75 via-[#311d61]/20 to-transparent" />
                    <span className="absolute start-5 top-5 rounded-lg bg-white/95 px-3 py-1 text-xs font-bold text-[#311d61] shadow-sm">
                      {project.status}
                    </span>
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#483579]">
                        {project.developer}
                      </p>
                      <h3 className="mt-2 font-heading text-2xl font-bold text-[#191c1d] sm:text-3xl">
                        {project.name}
                      </h3>
                      <p className="mt-2 flex items-center gap-1.5 text-sm text-[#494550]">
                        <MapPin className="h-4 w-4 text-[#483579]" />
                        <span>{project.location}</span>
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#494550]">
                        {project.description}
                      </p>
                      <p className="mt-4 text-xs font-medium text-[#494550]">
                        {project.unitTypes.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e7eb] pt-6">
                      <div>
                        <p className="text-xs text-[#494550]">Price from</p>
                        <p className="tabular-nums font-heading text-2xl font-bold text-[#311d61]">
                          {project.priceFrom.toLocaleString('en-US')} BHD
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#494550]">
                          <Calendar className="h-4 w-4 text-[#483579]" />
                          Handover {project.handover}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#311d61] px-5 py-2.5 text-xs font-semibold text-white transition-colors group-hover:bg-[#483579]">
                          <span>Register Interest</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Browse by Governorate (Rendered higher up in Options 3 & 4, here in Options 1 & 2) */}
        {designOption !== 'option3' && designOption !== 'option4' && (
          <section id="governorates" className="bg-[#f3f4f5] py-16 sm:py-20">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
              <div>
                <h2 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl">
                  {isAr ? 'تصفح حسب المحافظة' : 'Browse by governorate'}
                </h2>
                <p className="mt-1.5 text-sm text-[#494550] sm:text-base">
                  {isAr
                    ? 'استكشف العقارات حسب المحافظة'
                    : 'Explore listings by governorate'}
                </p>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {GOVERNORATES.map((gov) => (
                  <button
                    key={gov.key}
                    type="button"
                    onClick={() => handleGovernorateSelect(gov.key)}
                    className="group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-white p-6 text-start transition-all duration-150 hover:-translate-y-0.5 hover:border-[#483579]/40 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#311d61] text-white">
                          <Building2 className="h-5 w-5" />
                        </span>
                        <span className="tabular-nums text-xs font-semibold text-[#483579]">
                          {gov.areas.length} areas
                        </span>
                      </div>

                      <h3 className="mt-4 font-heading text-lg font-semibold text-[#191c1d] transition-colors group-hover:text-[#311d61]">
                        {gov.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#494550]">
                        {gov.areas.join(' · ')}
                      </p>
                    </div>

                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#311d61]">
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 10. Meet Our Agents */}
        {designOption === 'option3' ? (
          <Option3AgentsSlider
            lang={lang}
            properties={properties}
            onSelectAgent={handleAgentSelect}
          />
        ) : (
          <section id="agents" className="bg-white py-16 sm:py-20">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl">
                    {isAr ? 'تعرف على وكلائنا' : 'Meet our agents'}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#494550] sm:text-base">
                    Connect directly with Bahrain property specialists
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {!showAllAgents && (
                    <>
                      <button
                        type="button"
                        onClick={() => scrollRail(agentsRailRef, 'left')}
                        aria-label="Scroll agents left"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#191c1d] hover:border-[#311d61]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollRail(agentsRailRef, 'right')}
                        aria-label="Scroll agents right"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#191c1d] hover:border-[#311d61]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowAllAgents((v) => !v)}
                    className="ms-2 inline-flex cursor-pointer items-center gap-1 text-sm font-semibold text-[#311d61] hover:underline whitespace-nowrap"
                  >
                    <span>{showAllAgents ? 'Carousel view' : 'See all'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div
                ref={agentsRailRef}
                className={
                  showAllAgents
                    ? 'mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4'
                    : 'no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2'
                }
              >
                {AGENTS.map((agent) => {
                  const count = properties.filter((p) => p.agent.id === agent.id).length;
                  return (
                    <div
                      key={agent.id}
                      onClick={() => handleAgentSelect(agent.id)}
                      className={`group flex cursor-pointer flex-col items-center rounded-2xl border border-[#e5e7eb] bg-[#f8f9fa] p-6 text-center transition-all duration-150 hover:-translate-y-0.5 hover:border-[#483579]/40 hover:bg-white hover:shadow-md ${
                        showAllAgents ? '' : 'w-56 flex-none snap-start'
                      }`}
                    >
                      <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-[#e5e7eb] bg-white p-0.5 transition-colors group-hover:border-[#483579]">
                        {agent.photoUrl ? (
                          <img
                            src={agent.photoUrl}
                            alt={agent.name}
                            loading="lazy"
                            className="h-full w-full rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#311d61] font-heading text-lg font-bold text-white">
                            {agent.name
                              .split(' ')
                              .map((w) => w[0])
                              .join('')
                              .slice(0, 2)}
                          </div>
                        )}
                      </div>

                      <h3 className="mt-4 line-clamp-1 font-heading text-sm font-semibold text-[#191c1d]">
                        {agent.name}
                      </h3>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[#494550]">
                        {agent.designation}
                      </p>

                      <div className="mt-2 flex h-5 items-center justify-center">
                        {agent.isSuperagent ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#483579]">
                            <Award className="h-3 w-3" />
                            SuperAgent
                          </span>
                        ) : (
                          <span className="tabular-nums text-[11px] text-[#494550]">
                            {count > 0 ? `${count} active listings` : 'Verified specialist'}
                          </span>
                        )}
                      </div>

                      <div
                        className="mt-4 flex w-full items-center justify-center gap-2 border-t border-[#e5e7eb] pt-4"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={`tel:${agent.phone}`}
                          aria-label={`Call ${agent.name}`}
                          className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg border border-[#e5e7eb] bg-white text-xs font-semibold text-[#311d61] hover:border-[#311d61]"
                        >
                          <Phone className="h-3 w-3" />
                          <span>Call</span>
                        </a>
                        <a
                          href={`https://wa.me/${agent.whatsapp}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp ${agent.name}`}
                          className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg bg-[#25d366] text-xs font-semibold text-white hover:opacity-90"
                        >
                          <MessageCircle className="h-3 w-3" />
                          <span>Chat</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* 11. List Your Property CTA Banner / Option 4 AI Banner & Directory */}
        {designOption === 'option3' ? (
          <Option3ListPropertyBanner
            lang={lang}
            onOpenListProperty={() => setListPropertyOpen(true)}
          />
        ) : designOption === 'option4' ? (
          <>
            <Option4ManzilAiBanner
              aiQuery={aiQuery}
              onAiQueryChange={setAiQuery}
              onExecuteAiSearch={handleExecuteAiSearch}
            />
            <Option4ExploreDirectory
              onSelectArea={(area) => {
                setAiMatchIds(null);
                setAiSummary('');
                setSelectedAgentId(null);
                setFilters({ ...INITIAL_FILTERS, locations: [area] });
                setHasActiveSearch(true);
                scrollToResults();
              }}
              onSelectType={handleTypeSelect}
            />
            <section className="bg-[#311d61] py-6 text-white">
              <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-4 sm:px-8">
                <p className="font-heading text-base font-semibold sm:text-lg">
                  {isAr
                    ? 'هل لديك عقار للبيع أو الإيجار في البحرين؟'
                    : 'Have a property to rent or sell? We can help.'}
                </p>
                <button
                  type="button"
                  onClick={() => setListPropertyOpen(true)}
                  className="cursor-pointer rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-[#311d61] transition-colors hover:bg-[#ffdea4] hover:text-[#261900]"
                >
                  {isAr ? 'أدرج عقارك معنا' : 'List your property with us'}
                </button>
              </div>
            </section>
          </>
        ) : (
          <section className="bg-white py-8 sm:py-12">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
              <div className="relative overflow-hidden rounded-3xl bg-[#311d61] px-6 py-14 text-center sm:px-12 sm:py-20">
                <img
                  src="/assets/manzil/prop-zy3umzqxvfndg7dy.webp"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-luminosity"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#311d61]/90 via-[#483579]/80 to-[#311d61]/95"
                  aria-hidden="true"
                />

                <div className="relative z-10 mx-auto max-w-2xl">
                  <h2 className="text-balance font-heading text-3xl font-semibold tracking-[-0.025em] text-white sm:text-4xl lg:text-5xl">
                    {isAr
                      ? 'هل لديك عقار للبيع أو الإيجار؟'
                      : 'Have a property to rent or sell?'}
                  </h2>
                  <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base">
                    {isAr
                      ? 'أعلن مع منزل وتواصل مع مشترين ومستأجرين موثوقين في البحرين.'
                      : 'List with Manzil and reach verified buyers and tenants.'}
                  </p>

                  <button
                    type="button"
                    onClick={() => setListPropertyOpen(true)}
                    className="mt-8 inline-flex h-12 cursor-pointer items-center gap-3 rounded-full bg-white ps-6 pe-2 text-sm font-bold text-[#311d61] shadow-lg transition-transform duration-150 hover:scale-[1.02]"
                  >
                    <span>{isAr ? 'أدرج عقارك' : 'List your property'}</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#311d61] text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* 12. Footer */}
      {designOption === 'option3' ? (
        <footer className="border-t border-[#e5e7eb] bg-white pt-12 pb-10">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="grid items-end gap-8 pb-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h2 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl">
                  Find Your Next Home in Bahrain with Manzil
                </h2>
                <p className="mt-2 text-sm text-[#494550]">
                  Verified Bahrain listings, direct agent access, and weekly market updates ·{' '}
                  <a
                    href="mailto:info@manzil.aaloa.com"
                    className="font-semibold text-[#311d61] hover:underline"
                  >
                    info@manzil.aaloa.com
                  </a>
                </p>
              </div>
              <div className="lg:col-span-6">
                {newsletterSubscribed ? (
                  <div className="flex items-center gap-2 rounded-2xl border border-[#e5e7eb] bg-[#f8f9fa] px-4 py-3 text-xs font-semibold text-[#311d61]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Subscribed — weekly Bahrain listings will arrive in your inbox.</span>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newsletterEmail.trim()) return;
                      setNewsletterSubscribed(true);
                      setNewsletterEmail('');
                    }}
                    className="flex flex-col gap-2 sm:flex-row"
                  >
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Get new listings in your inbox — enter your email"
                      className="h-11 min-w-0 flex-1 rounded-full border border-[#e5e7eb] bg-[#f8f9fa] px-5 text-sm outline-none focus:border-[#483579] focus:bg-white"
                    />
                    <button
                      type="submit"
                      className="h-11 shrink-0 cursor-pointer rounded-full bg-[#311d61] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#483579]"
                    >
                      Subscribe
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Option 3 Signature Brand Band Footer */}
            <div className="rounded-3xl bg-[#311d61] px-6 py-8 text-white sm:px-10">
              <div className="flex flex-col items-center justify-between gap-6 border-b border-white/15 pb-6 md:flex-row">
                <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-white/90">
                  <button
                    type="button"
                    onClick={() => handleQuickFilter('sale')}
                    className="cursor-pointer hover:text-[#ffdea4]"
                  >
                    Buy
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickFilter('rent')}
                    className="cursor-pointer hover:text-[#ffdea4]"
                  >
                    Rent
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickFilter('commercial')}
                    className="cursor-pointer hover:text-[#ffdea4]"
                  >
                    Commercial
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('new-projects')}
                    className="cursor-pointer hover:text-[#ffdea4]"
                  >
                    New Projects
                  </button>
                </div>

                <div className="flex items-center gap-2.5">
                  <img
                    src="/assets/aistudio/logo_11fcaffe.webp"
                    alt="Manzil"
                    className="h-9 w-9 rounded-xl object-cover ring-1 ring-white/25"
                  />
                  <span className="font-heading text-xl font-semibold tracking-tight text-white">
                    Manzil
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-white/90">
                  <button
                    type="button"
                    onClick={() => scrollToSection('agents')}
                    className="cursor-pointer hover:text-[#ffdea4]"
                  >
                    Our Agents
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMortgageInitialPrice(185000);
                      setMortgageOpen(true);
                    }}
                    className="cursor-pointer hover:text-[#ffdea4]"
                  >
                    Mortgage
                  </button>
                  <button
                    type="button"
                    onClick={() => setSavedOpen(true)}
                    className="cursor-pointer hover:text-[#ffdea4]"
                  >
                    Saved
                  </button>
                  <button
                    type="button"
                    onClick={() => setAboutOpen(true)}
                    className="cursor-pointer hover:text-[#ffdea4]"
                  >
                    About Us
                  </button>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-xs text-white/75">
                <p>© 2026 Manzil. All rights reserved.</p>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex cursor-pointer items-center gap-2 font-semibold text-white hover:text-[#ffdea4]"
                >
                  <span>Back to top</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#311d61]">
                    <ArrowUp className="h-3.5 w-3.5" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </footer>
      ) : (
        <footer className="border-t border-[#e5e7eb] bg-white pt-14 pb-8">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/assets/aistudio/logo_11fcaffe.webp"
                    alt="Manzil"
                    className="h-9 w-9 rounded-xl object-cover"
                  />
                  <span className="font-heading text-xl font-bold tracking-tight text-[#311d61]">
                    Manzil
                  </span>
                </div>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#494550]">
                  Browse hundreds of villas and apartments for sale and rent across the Kingdom of Bahrain.
                </p>
                <a
                  href="mailto:info@manzil.aaloa.com"
                  className="mt-4 inline-block text-sm font-semibold text-[#311d61] hover:underline"
                >
                  info@manzil.aaloa.com
                </a>
              </div>

              <div className="md:col-span-2">
                <p className="font-heading text-sm font-bold text-[#191c1d]">
                  Buy &amp; Rent
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#494550]">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleQuickFilter('sale')}
                      className="cursor-pointer hover:text-[#311d61]"
                    >
                      Buy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleQuickFilter('rent')}
                      className="cursor-pointer hover:text-[#311d61]"
                    >
                      Rent
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleQuickFilter('commercial')}
                      className="cursor-pointer hover:text-[#311d61]"
                    >
                      Commercial
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('new-projects')}
                      className="cursor-pointer hover:text-[#311d61]"
                    >
                      New Projects
                    </button>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-2">
                <p className="font-heading text-sm font-bold text-[#191c1d]">
                  Manzil
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#494550]">
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('agents')}
                      className="cursor-pointer hover:text-[#311d61]"
                    >
                      Our Agents
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setMortgageInitialPrice(185000);
                        setMortgageOpen(true);
                      }}
                      className="cursor-pointer hover:text-[#311d61]"
                    >
                      Mortgage Calculator
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setSavedOpen(true)}
                      className="cursor-pointer hover:text-[#311d61]"
                    >
                      Saved Properties
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setAboutOpen(true)}
                      className="cursor-pointer hover:text-[#311d61]"
                    >
                      About Us
                    </button>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-4">
                <p className="font-heading text-sm font-bold text-[#191c1d]">
                  Newsletter
                </p>
                <p className="mt-2 text-sm text-[#494550]">
                  Get new listings in your inbox.
                </p>
                {newsletterSubscribed ? (
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] px-4 py-3 text-xs font-semibold text-[#311d61]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Subscribed — weekly Bahrain listings will arrive in your inbox.</span>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newsletterEmail.trim()) return;
                      setNewsletterSubscribed(true);
                      setNewsletterEmail('');
                    }}
                    className="mt-4 flex gap-2"
                  >
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Your email"
                      className="h-11 min-w-0 flex-1 rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] px-3.5 text-sm outline-none focus:border-[#483579] focus:bg-white"
                    />
                    <button
                      type="submit"
                      className="h-11 shrink-0 cursor-pointer rounded-xl bg-[#311d61] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#483579]"
                    >
                      Subscribe
                    </button>
                  </form>
                )}
              </div>
            </div>

            {designOption === 'option1' && (
              <div className="mt-12 overflow-hidden border-b border-[#e5e7eb] pb-6 text-center select-none">
                <p className="manzil-footer-wordmark font-heading text-[clamp(5rem,18vw,14rem)] font-extrabold leading-[0.88] tracking-[-0.04em]">
                  Manzil
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e7eb] pt-6 text-xs text-[#494550]">
              <p>© 2026 Manzil. All rights reserved.</p>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex cursor-pointer items-center gap-2 font-semibold text-[#191c1d] hover:text-[#311d61]"
              >
                <span>Back to top</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#311d61] text-white">
                  <ArrowUp className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>
          </div>
        </footer>
      )}

      {/* Bottom Floating Option 1 / Option 2 / Option 3 / Option 4 Switcher Bar */}
      <div className="fixed inset-x-0 bottom-3 z-40 flex justify-center px-4 pointer-events-none">
        <div
          role="tablist"
          aria-label="Homepage layout option"
          className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-[#e5e7eb] bg-white/95 p-1 shadow-[0_12px_32px_rgba(49,29,97,0.18)] backdrop-blur-md"
        >
          {(['option1', 'option2', 'option3', 'option4'] as const).map((opt, idx) => (
            <button
              key={opt}
              type="button"
              role="tab"
              aria-selected={designOption === opt}
              onClick={() => switchDesign(opt)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap sm:px-4 ${
                designOption === opt
                  ? 'bg-[#311d61] text-white'
                  : 'text-[#494550] hover:text-[#311d61]'
              }`}
            >
              Option {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Modals */}
      <PropertyDetailModal
        property={activeProperty}
        isSaved={activeProperty ? savedIds.includes(activeProperty.id) : false}
        onToggleSave={toggleSave}
        onClose={() => setActiveProperty(null)}
        onOpenMortgage={(price) => {
          setMortgageInitialPrice(price);
          setMortgageOpen(true);
        }}
      />

      <SavedPropertiesModal
        open={savedOpen}
        properties={savedProperties}
        onClose={() => setSavedOpen(false)}
        onSelectProperty={setActiveProperty}
        onRemoveSaved={toggleSave}
      />

      <MortgageCalculatorModal
        open={mortgageOpen}
        initialPrice={mortgageInitialPrice}
        onClose={() => setMortgageOpen(false)}
      />

      <ListPropertyModal
        open={listPropertyOpen}
        onClose={() => setListPropertyOpen(false)}
        onSubmitListing={handlePublishProperty}
      />

      <AgenciesModal
        open={agenciesOpen}
        onClose={() => setAgenciesOpen(false)}
      />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />

      {aboutOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setAboutOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#e5e7eb] pb-4">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/aistudio/logo_11fcaffe.webp"
                  alt="Manzil"
                  className="h-8 w-8 rounded-lg"
                />
                <h2 className="font-heading text-lg font-bold text-[#191c1d]">
                  About Manzil
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAboutOpen(false)}
                aria-label="Close about modal"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#494550]">
              Manzil connects buyers, tenants, and investors directly with verified properties and trusted real estate specialists across all five Governorates of the Kingdom of Bahrain.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-[#f3f4f5] p-4 text-center">
              <div>
                <p className="tabular-nums font-heading text-2xl font-bold text-[#311d61]">
                  {stats.listings}
                </p>
                <p className="text-xs text-[#494550]">Live listings</p>
              </div>
              <div>
                <p className="tabular-nums font-heading text-2xl font-bold text-[#311d61]">
                  {stats.areas}
                </p>
                <p className="text-xs text-[#494550]">Bahrain areas covered</p>
              </div>
            </div>
            <p className="mt-4 text-xs text-[#494550]">
              Enquiries:{' '}
              <a
                href="mailto:info@manzil.aaloa.com"
                className="font-semibold text-[#311d61]"
              >
                info@manzil.aaloa.com
              </a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
