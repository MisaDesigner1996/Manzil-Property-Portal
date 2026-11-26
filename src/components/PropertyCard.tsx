import React from 'react';
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Heart,
  Phone,
  MessageCircle,
  Camera,
  BadgeCheck,
  Award,
  ArrowUpRight,
} from 'lucide-react';
import { Property } from '../data/manzilData';

interface PropertyCardProps {
  property: Property;
  isSaved: boolean;
  onToggleSave: (id: number) => void;
  onSelect: (property: Property) => void;
  variant?: 'featured' | 'compact';
  designOption?: 'option1' | 'option2' | 'option3' | 'option4';
  lang?: 'en' | 'ar';
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  isSaved,
  onToggleSave,
  onSelect,
  variant = 'featured',
  designOption = 'option2',
  lang = 'en',
}) => {
  const isRent = property.propertyFor === 'rent';
  const formattedPrice = property.price.toLocaleString('en-US');

  if (designOption === 'option1') {
    return (
      <article
        onClick={() => onSelect(property)}
        className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#483579]/30 hover:shadow-[0_12px_32px_rgba(49,29,97,0.08)]"
      >
        <div
          className={`relative overflow-hidden bg-[#edeeef] ${
            variant === 'featured' ? 'aspect-[16/10]' : 'aspect-[16/11]'
          }`}
        >
          <img
            src={property.thumbnail}
            alt={property.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
            aria-hidden="true"
          />

          <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#311d61] shadow-sm backdrop-blur-sm">
              <span>
                {isRent
                  ? lang === 'ar'
                    ? 'للإيجار'
                    : 'To rent'
                  : lang === 'ar'
                  ? 'للبيع'
                  : 'For sale'}
              </span>
              {property.agent?.isSuperagent && (
                <>
                  <span aria-hidden="true" className="text-[#cac4d1]">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#483579]">
                    <Award className="h-3 w-3" />
                    SuperAgent
                  </span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(property.id);
              }}
              aria-label={isSaved ? 'Remove from saved properties' : 'Save property'}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#191c1d] shadow-sm backdrop-blur-sm transition-transform duration-150 hover:scale-105"
            >
              <Heart
                className={`h-4 w-4 transition-colors ${
                  isSaved ? 'fill-[#483579] text-[#483579]' : 'text-[#494550]'
                }`}
              />
            </button>
          </div>

          <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between text-xs font-medium text-white">
            <div className="flex items-center gap-1.5">
              {property.verified && (
                <span className="inline-flex items-center gap-1 text-white/95">
                  <BadgeCheck className="h-3.5 w-3.5 text-[#ffdea4]" />
                  <span>Verified</span>
                </span>
              )}
            </div>
            <span className="tabular-nums inline-flex items-center gap-1 rounded-md bg-black/50 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
              <Camera className="h-3 w-3" />
              {property.imagesCount}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#494550]">
            <span>{property.propertyType}</span>
            <span aria-hidden="true">·</span>
            <span>{property.furnished}</span>
            {property.rentType && (
              <>
                <span aria-hidden="true">·</span>
                <span className="capitalize text-[#483579]">{property.rentType}</span>
              </>
            )}
          </div>

          <h3 className="mt-1.5 line-clamp-1 font-heading text-base font-semibold tracking-[-0.015em] text-[#191c1d] transition-colors group-hover:text-[#311d61] sm:text-[17px]">
            {property.title}
          </h3>

          <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#494550]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#483579]" />
            <span className="truncate">
              {property.community}, {property.governorate}
            </span>
          </p>

          <div className="tabular-nums mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#e5e7eb] pt-4 text-xs font-medium text-[#494550]">
            <span className="inline-flex items-center gap-1.5">
              <BedDouble className="h-4 w-4 text-[#483579]" />
              {property.bedroom === 0 ? 'Studio' : `${property.bedroom} beds`}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Bath className="h-4 w-4 text-[#483579]" />
              {property.bathroom} baths
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Maximize2 className="h-3.5 w-3.5 text-[#483579]" />
              {property.size} m²
            </span>
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
            <p className="tabular-nums font-heading text-xl font-semibold tracking-[-0.02em] text-[#311d61]">
              {formattedPrice} BHD
              {isRent && (
                <span className="text-xs font-medium text-[#494550]"> /month</span>
              )}
            </p>

            <div
              className="flex items-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              <a
                href={`tel:${property.agent.phone}`}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-white px-3 text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61] hover:bg-[#f3f4f5]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call</span>
              </a>
              <a
                href={`https://wa.me/${property.agent.whatsapp}?text=${encodeURIComponent(
                  `Hello ${property.agent.name}, I am interested in "${property.title}" (${property.referenceNumber}) on Manzil.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#25d366] px-3 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </article>
    );
  }

  if (designOption === 'option3') {
    return (
      <article
        onClick={() => onSelect(property)}
        className="group flex h-full cursor-pointer flex-col"
      >
        {/* Clean Full-Bleed Square/4:3 Architectural Thumbnail with Minimal Save Affordance */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#edeeef]">
          <img
            src={property.thumbnail}
            alt={property.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(property.id);
            }}
            aria-label={isSaved ? 'Remove from saved properties' : 'Save property'}
            className="absolute end-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#191c1d] shadow-sm backdrop-blur-sm transition-transform duration-150 hover:scale-105"
          >
            <Heart
              className={`h-3.5 w-3.5 ${
                isSaved ? 'fill-[#483579] text-[#483579]' : 'text-[#494550]'
              }`}
            />
          </button>
          <span className="absolute bottom-3 start-3 rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-[#311d61] backdrop-blur-sm">
            {isRent
              ? lang === 'ar'
                ? 'للإيجار'
                : 'To rent'
              : lang === 'ar'
              ? 'للبيع'
              : 'For sale'}
          </span>
        </div>

        {/* Compact Specs Line Directly Below Photo (Option 3 Reference Style) */}
        <div className="tabular-nums mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#494550]">
          <span className="inline-flex items-center gap-1">
            <BedDouble className="h-3.5 w-3.5 text-[#483579]" />
            {property.bedroom === 0 ? 'Studio' : property.bedroom}
          </span>
          <span className="inline-flex items-center gap-1">
            <Bath className="h-3.5 w-3.5 text-[#483579]" />
            {property.bathroom}
          </span>
          <span className="inline-flex items-center gap-1">
            <Maximize2 className="h-3 w-3 text-[#483579]" />
            {property.size} m²
          </span>
          {property.verified && (
            <span className="ms-auto inline-flex items-center gap-1 text-[11px] font-semibold text-[#483579]">
              <BadgeCheck className="h-3.5 w-3.5" />
              Verified
            </span>
          )}
        </div>

        <h3 className="mt-1.5 line-clamp-1 font-heading text-[15px] font-semibold tracking-[-0.015em] text-[#191c1d] transition-colors group-hover:text-[#311d61]">
          {property.title}
        </h3>
        <p className="mt-0.5 line-clamp-1 text-xs text-[#494550]">
          {property.community}, {property.governorate}
        </p>

        <div className="mt-2.5 flex items-center justify-between gap-3">
          <p className="tabular-nums font-heading text-lg font-semibold tracking-[-0.02em] text-[#191c1d]">
            {formattedPrice} BHD
            {isRent && (
              <span className="text-xs font-normal text-[#494550]">/mo</span>
            )}
          </p>

          <div
            className="flex items-center gap-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href={`tel:${property.agent.phone}`}
              aria-label={`Call agent for ${property.title}`}
              className="inline-flex h-8 items-center gap-1 rounded-full border border-[#e5e7eb] bg-white px-2.5 text-[11px] font-semibold text-[#311d61] transition-colors hover:border-[#311d61]"
            >
              <Phone className="h-3 w-3" />
              <span>Call</span>
            </a>
            <a
              href={`https://wa.me/${property.agent.whatsapp}?text=${encodeURIComponent(
                `Hello ${property.agent.name}, I am interested in "${property.title}" (${property.referenceNumber}) on Manzil.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp agent for ${property.title}`}
              className="inline-flex h-8 items-center gap-1 rounded-full bg-[#25d366] px-2.5 text-[11px] font-semibold text-white transition-opacity hover:opacity-90"
            >
              <MessageCircle className="h-3 w-3" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </article>
    );
  }

  if (designOption === 'option4') {
    return (
      <article
        onClick={() => onSelect(property)}
        className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#483579]/40 hover:shadow-xl"
      >
        <div className="relative aspect-[4/4.2] overflow-hidden bg-[#191030]">
          <img
            src={property.thumbnail}
            alt={property.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160c2e] via-[#160c2e]/35 to-black/15"
            aria-hidden="true"
          />

          <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
            <span className="rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#311d61] backdrop-blur-sm">
              {isRent ? (lang === 'ar' ? 'للإيجار' : 'To rent') : lang === 'ar' ? 'للبيع' : 'For sale'}
              {property.verified ? ' · Verified' : ''}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(property.id);
              }}
              aria-label={isSaved ? 'Remove from saved properties' : 'Save property'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#191c1d] shadow-xs transition-transform duration-150 hover:scale-105"
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  isSaved ? 'fill-[#483579] text-[#483579]' : 'text-[#494550]'
                }`}
              />
            </button>
          </div>

          <div className="absolute inset-x-4 bottom-4 text-white">
            <span className="inline-block rounded bg-[#e9ddff] px-2 py-0.5 text-[10px] font-bold text-[#311d61]">
              {property.propertyType}
            </span>
            <h3 className="mt-2 line-clamp-1 font-heading text-base font-semibold tracking-[-0.015em] text-white">
              {property.title}
            </h3>
            <p className="mt-0.5 line-clamp-1 text-xs text-white/80">
              {property.community}, {property.governorate}
            </p>
            <div className="tabular-nums mt-2 flex items-center gap-3 text-[11px] text-white/85">
              <span>{property.bedroom === 0 ? 'Studio' : `${property.bedroom} Beds`}</span>
              <span>·</span>
              <span>{property.bathroom} Baths</span>
              <span>·</span>
              <span>{property.size} m²</span>
            </div>
            <p className="tabular-nums mt-2.5 font-heading text-xl font-bold text-white">
              {formattedPrice} BHD
              {isRent && (
                <span className="text-xs font-medium text-white/75"> /mo</span>
              )}
            </p>
          </div>
        </div>

        <div
          className="grid grid-cols-2 gap-2 border-t border-[#e5e7eb] bg-white p-3"
          onClick={(e) => e.stopPropagation()}
        >
          <a
            href={`tel:${property.agent.phone}`}
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call</span>
          </a>
          <a
            href={`https://wa.me/${property.agent.whatsapp}?text=${encodeURIComponent(
              `Hello ${property.agent.name}, I am interested in "${property.title}" (${property.referenceNumber}) on Manzil.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-[#25d366] text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </article>
    );
  }

  // Option 2 Minimalist Architectural Card
  return (
    <article
      onClick={() => onSelect(property)}
      className="group flex h-full cursor-pointer flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#edeeef]">
        <img
          src={property.thumbnail}
          alt={property.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent"
          aria-hidden="true"
        />

        <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#311d61] shadow-xs backdrop-blur-sm">
            {isRent
              ? lang === 'ar'
                ? 'للإيجار'
                : 'To rent'
              : lang === 'ar'
              ? 'للبيع'
              : 'For sale'}
            {property.agent?.isSuperagent ? ' · SuperAgent' : ''}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(property.id);
              }}
              aria-label={isSaved ? 'Remove from saved properties' : 'Save property'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#191c1d] shadow-xs transition-transform duration-150 hover:scale-105"
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  isSaved ? 'fill-[#483579] text-[#483579]' : 'text-[#494550]'
                }`}
              />
            </button>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#191c1d] shadow-xs transition-colors group-hover:bg-[#311d61] group-hover:text-white">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between text-xs font-medium text-white">
          <span className="inline-flex items-center gap-1 text-white/95">
            {property.verified && (
              <>
                <BadgeCheck className="h-3.5 w-3.5 text-[#ffdea4]" />
                <span>Verified</span>
              </>
            )}
          </span>
          <span className="tabular-nums inline-flex items-center gap-1 rounded-md bg-black/50 px-2 py-0.5 text-[11px] text-white backdrop-blur-sm">
            <Camera className="h-3 w-3" />
            {property.imagesCount}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 font-heading text-[15px] font-semibold tracking-[-0.015em] text-[#191c1d] transition-colors group-hover:text-[#311d61]">
            {property.title}
          </h3>
          <p className="tabular-nums shrink-0 font-heading text-[15px] font-semibold tracking-[-0.015em] text-[#311d61]">
            {formattedPrice} BHD
            {isRent && (
              <span className="text-[11px] font-medium text-[#494550]">/mo</span>
            )}
          </p>
        </div>

        <div className="mt-1.5 flex items-center justify-between gap-2 text-xs text-[#494550]">
          <span className="flex items-center gap-1 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#483579]" />
            <span className="truncate">{property.community}</span>
          </span>
          <span className="shrink-0 text-[#494550]">
            {property.propertyType} · {property.furnished}
            {property.rentType ? ` · ${property.rentType}` : ''}
          </span>
        </div>

        <div className="tabular-nums mt-3 flex items-center justify-between border-t border-[#e5e7eb] pt-3 text-xs font-medium text-[#494550]">
          <span className="inline-flex items-center gap-1">
            <Maximize2 className="h-3.5 w-3.5 text-[#483579]" />
            {property.size} m²
          </span>
          <span className="inline-flex items-center gap-1">
            <BedDouble className="h-3.5 w-3.5 text-[#483579]" />
            {property.bedroom === 0 ? 'Studio' : `${property.bedroom} Bed`}
          </span>
          <span className="inline-flex items-center gap-1">
            <Bath className="h-3.5 w-3.5 text-[#483579]" />
            {property.bathroom} Bath
          </span>
        </div>

        <div
          className="mt-3 flex items-center gap-2 pt-1"
          onClick={(e) => e.stopPropagation()}
        >
          <a
            href={`tel:${property.agent.phone}`}
            className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-white text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61] hover:bg-[#f3f4f5]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call</span>
          </a>
          <a
            href={`https://wa.me/${property.agent.whatsapp}?text=${encodeURIComponent(
              `Hello ${property.agent.name}, I am interested in "${property.title}" (${property.referenceNumber}) on Manzil.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25d366] text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
};
