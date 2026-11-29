'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  ArrowRight,
  Heart,
  Sparkles,
  Building2,
  Utensils,
  Ticket,
  Calendar,
} from 'lucide-react';
import { TourPackage } from '@/constants/toursData';
import { getUpcomingBatchInfo } from '@/utils/upcomingBatches';

interface SpiritualJourneysSectionProps {
  tours: TourPackage[];
}

export default function SpiritualJourneysSection({ tours }: SpiritualJourneysSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Responsive items-per-page calculation
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const visibleCardsCount = isMobile ? 1 : isTablet ? 2 : 3;

  // Ensure favorite tours are prioritized in order (Mumbai, Sanwaliya [Featured], Girnar, etc.)
  const sortedTours = React.useMemo(() => {
    if (!tours || tours.length === 0) return [];
    
    // Check if user has specific order or pick top tours
    const mumbai = tours.find(t => 
      t.slug?.includes('mumbai-ujjain') || 
      t.id?.includes('mumbai-ujjain') ||
      (t.title?.toLowerCase().includes('mumbai') && t.title?.toLowerCase().includes('ujjain'))
    );
    const sanwaliya = tours.find(t => 
      t.slug?.includes('sanwaliya') || 
      t.id?.includes('sanwaliya') || 
      t.title?.toLowerCase().includes('sanwaliya')
    );
    const girnar = tours.find(t => 
      t.slug?.includes('girnar') || 
      t.id?.includes('girnar') || 
      t.title?.toLowerCase().includes('girnar') ||
      t.title?.toLowerCase().includes('somnath')
    );

    const ordered = [mumbai, sanwaliya, girnar].filter(Boolean) as TourPackage[];
    for (const t of tours) {
      if (!ordered.some(o => o.id === t.id || o.slug === t.slug)) {
        ordered.push(t);
      }
    }
    return ordered;
  }, [tours]);

  const maxIndex = Math.max(0, sortedTours.length - visibleCardsCount);

  const handlePrev = useCallback(() => {
    setCurrentIndex(prev => (prev > 0 ? prev - 1 : maxIndex));
  }, [maxIndex]);

  const handleNext = useCallback(() => {
    setCurrentIndex(prev => (prev < maxIndex ? prev + 1 : 0));
  }, [maxIndex]);

  // Touch Swipe Handlers for mobile/tablet
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;
    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Dot count (typically 3 primary pagination states)
  const totalPages = Math.min(3, Math.max(1, maxIndex + 1));
  const activeDotIndex = Math.min(
    totalPages - 1,
    Math.round((currentIndex / (maxIndex || 1)) * (totalPages - 1))
  );

  return (
    <section className="relative py-16 sm:py-20 bg-[#FAF7F2] border-b border-[#EDE2D0] overflow-hidden select-none font-sans">
      
      {/* ─── DELICATE BACKGROUND WATERMARKS ─── */}
      {/* Top Left Airplane Flight Path Graphic */}
      <div className="absolute top-4 left-4 sm:top-8 sm:left-12 pointer-events-none opacity-30 sm:opacity-40">
        <svg width="220" height="110" viewBox="0 0 220 110" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M10 95 C 40 40, 110 20, 175 45 C 190 52, 205 40, 215 25"
            stroke="#C65A2E"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            fill="none"
          />
          {/* Airplane Icon */}
          <g transform="translate(195, 12) rotate(32)">
            <path
              d="M15 0 L18 8 L28 11 L18 13 L15 22 L13 14 L4 12 L13 10 Z"
              fill="#C65A2E"
              opacity="0.85"
            />
          </g>
        </svg>
      </div>

      {/* Top Right Temple Shikhar Silhouette Watermark */}
      <div className="absolute top-0 right-0 pointer-events-none opacity-[0.07] sm:opacity-[0.10] select-none translate-x-12 -translate-y-6">
        <svg width="340" height="380" viewBox="0 0 340 380" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M170 10 L185 55 L210 90 L225 150 L250 210 L280 290 L310 380 L30 380 L60 290 L90 210 L115 150 L130 90 L155 55 Z"
            fill="#C65A2E"
          />
          <path d="M170 0 L172 15 L168 15 Z" fill="#C65A2E" />
          <circle cx="170" cy="18" r="4" fill="#C65A2E" />
        </svg>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-12">
        
        {/* ─── SECTION HEADER ─── */}
        <div className="flex flex-col items-center justify-center text-center relative">
          
          {/* Top Pill Badge with Temple Icon & Delicate Lines */}
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 sm:w-12 h-px bg-[#E2D5C3]" />
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5EDE4] border border-[#E7D9C9] text-[11px] sm:text-xs font-bold text-[#C65A2E] shadow-2xs">
              <span className="text-xs">🛕</span>
              <span>Spiritual Journeys</span>
            </div>
            <span className="w-8 sm:w-12 h-px bg-[#E2D5C3]" />
          </div>

          {/* Large Editorial Headline */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#1F1916] tracking-tight leading-tight">
            Explore Our <span className="text-[#D95620] font-serif italic">Journeys</span>
          </h2>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-[#756B63] mt-2 max-w-xl font-normal leading-relaxed">
            Discover thoughtfully curated spiritual journeys across India.
          </p>

          {/* "View All Trips" on Desktop Aligned to the Right */}
          <div className="hidden md:block absolute right-0 bottom-1">
            <Link
              href="/tours-travels"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#1F1916] hover:text-[#D95620] transition-colors group"
            >
              <span>View All Trips</span>
              <span className="w-7 h-7 rounded-full border border-[#D5C6B5] group-hover:border-[#D95620] flex items-center justify-center transition-all bg-white shadow-2xs">
                <ArrowRight className="w-3.5 h-3.5 text-[#1F1916] group-hover:text-[#D95620] transition-colors" />
              </span>
            </Link>
          </div>
        </div>

        {/* ─── CAROUSEL CONTAINER ─── */}
        <div
          className="relative px-0 sm:px-6"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            aria-label="Previous Trip"
            className="hidden sm:flex absolute -left-2 lg:-left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-white border border-[#E8DEC8] text-[#493B34] hover:text-[#D95620] hover:border-[#D95620] shadow-md hover:shadow-lg items-center justify-center transition-all cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={handleNext}
            aria-label="Next Trip"
            className="hidden sm:flex absolute -right-2 lg:-right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-white border border-[#E8DEC8] text-[#493B34] hover:text-[#D95620] hover:border-[#D95620] shadow-md hover:shadow-lg items-center justify-center transition-all cursor-pointer active:scale-95"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Cards Track with Smooth Transitions */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / visibleCardsCount)}%)`,
              }}
            >
              {sortedTours.map((pkg, idx) => {
                // Determine if this is the "Most Popular" featured card (middle card or sanwaliya)
                const isSanwaliya =
                  pkg.slug?.includes('sanwaliya') ||
                  pkg.id?.includes('sanwaliya') ||
                  pkg.title?.toLowerCase().includes('sanwaliya');
                const isFeatured = isSanwaliya || (idx === 1 && !isMobile);

                const isFav = !!favorites[pkg.id || pkg.slug];
                const upcoming = getUpcomingBatchInfo(pkg.batchDates, pkg.durationDays);

                return (
                  <div
                    key={pkg.id || pkg.slug}
                    className="px-2.5 sm:px-3 shrink-0"
                    style={{ width: `${100 / visibleCardsCount}%` }}
                  >
                    <div
                      className={`h-full bg-white rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between group relative ${
                        isFeatured
                          ? 'border-2 border-[#D95620] shadow-xl hover:shadow-2xl'
                          : 'border border-[#EDE2D0] shadow-2xs hover:shadow-lg hover:border-[#E8B9A5]'
                      }`}
                    >
                      {/* ── CARD TOP / IMAGE ── */}
                      <div>
                        <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-[#F7F4EF]">
                          <img
                            src={pkg.image}
                            alt={pkg.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                          />

                          {/* Floating "Most Popular" Badge for Featured Card */}
                          {isFeatured && (
                            <div className="absolute top-3 left-3 z-20">
                              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-[#D95620] text-white text-[11px] font-bold shadow-xs">
                                <Sparkles className="w-3 h-3 text-yellow-200 fill-yellow-200" />
                                <span>Most Popular</span>
                              </span>
                            </div>
                          )}

                          {/* Floating Duration Badge (offset if popular badge is present) */}
                          <div className={`absolute z-20 ${isFeatured ? 'top-10 left-3 mt-1' : 'top-3 left-3'}`}>
                            <span className="px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-xs text-white text-[11px] font-bold tracking-tight shadow-xs">
                              {pkg.durationLabel || `${pkg.durationDays} Days / ${pkg.durationNights} Nights`}
                            </span>
                          </div>

                          {/* Floating Wishlist Heart Icon */}
                          <button
                            onClick={(e) => toggleFavorite(e, pkg.id || pkg.slug)}
                            aria-label="Add to Wishlist"
                            className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/85 hover:bg-white backdrop-blur-xs flex items-center justify-center text-[#756B63] hover:text-[#D95620] shadow-2xs transition-colors cursor-pointer"
                          >
                            <Heart
                              className={`w-4 h-4 transition-colors ${
                                isFav ? 'text-[#D95620] fill-[#D95620]' : 'text-[#756B63]'
                              }`}
                            />
                          </button>
                        </div>

                        {/* ── CARD BODY ── */}
                        <div className="p-4 sm:p-5 space-y-2.5">
                          {/* Location Pin Line */}
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#D95620]">
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">
                              {pkg.destination || 'Holy Dham'}, {pkg.state || 'India'}
                            </span>
                          </div>

                          {/* Package Title */}
                          <Link href={`/tours-travels/${pkg.slug}`}>
                            <h3 className="font-serif text-base sm:text-lg font-bold text-[#1F1916] leading-snug line-clamp-2 hover:text-[#D95620] transition-colors cursor-pointer">
                              {pkg.title}
                            </h3>
                          </Link>

                          {/* Short Description */}
                          <p className="text-xs text-[#756B63] line-clamp-2 leading-relaxed">
                            {pkg.overview || pkg.subtitle}
                          </p>

                          {/* Inclusion Chips */}
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF6F0] text-[#756B63] text-[10px] sm:text-[11px] border border-[#EAE0D2]">
                              <Building2 className="w-3 h-3 text-[#C65A2E]" />
                              <span>AC Hotel Stay</span>
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF6F0] text-[#756B63] text-[10px] sm:text-[11px] border border-[#EAE0D2]">
                              <Utensils className="w-3 h-3 text-[#C65A2E]" />
                              <span>Satvik Meals</span>
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF6F0] text-[#756B63] text-[10px] sm:text-[11px] border border-[#EAE0D2]">
                              <Ticket className="w-3 h-3 text-[#C65A2E]" />
                              <span>Temple Darshan Pass</span>
                            </span>
                          </div>

                          {/* Dynamic Departure Batch Pill */}
                          {upcoming?.badgeText && (
                            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F0FDF4] border border-[#BBF7D0] text-[#166534] text-[11px] font-semibold mt-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                              <span className="truncate">{upcoming.badgeText}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* ── CARD FOOTER / PRICING & ACTION ── */}
                      <div className="p-4 sm:p-5 pt-3 border-t border-[#EDE2D0]/70 flex items-center justify-between gap-2 mt-2">
                        <div>
                          <span className="text-[10px] text-[#8C7E74] uppercase tracking-wider block font-semibold">
                            Starting from
                          </span>
                          <span className="text-lg sm:text-xl font-black text-[#1F1916] font-serif">
                            {pkg.priceDisplay
                              ? pkg.priceDisplay.replace(' per person', '')
                              : `₹${pkg.basePrice.toLocaleString('en-IN')}`}
                          </span>
                        </div>

                        <Link
                          href={`/tours-travels/${pkg.slug}`}
                          className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl bg-[#D95620] hover:bg-[#B94514] text-white text-xs font-bold shadow-xs hover:shadow-md transition-all active:scale-95"
                        >
                          <span>Book Trip</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ─── PAGINATION DOTS INDICATOR ─── */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {Array.from({ length: totalPages }).map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setCurrentIndex(Math.min(maxIndex, dotIdx * (isMobile ? 1 : 2)))}
                aria-label={`Go to slide page ${dotIdx + 1}`}
                className={`transition-all duration-300 cursor-pointer ${
                  dotIdx === activeDotIndex
                    ? 'w-7 h-2.5 rounded-full bg-[#D95620]'
                    : 'w-2.5 h-2.5 rounded-full bg-[#E5D7C7] hover:bg-[#D5C5B3]'
                }`}
              />
            ))}
          </div>

          {/* Mobile "View All Trips" CTA */}
          <div className="block md:hidden text-center mt-6">
            <Link
              href="/tours-travels"
              className="inline-flex items-center gap-2 px-6 h-10 rounded-xl bg-white border border-[#D5C6B5] text-[#1F1916] text-xs font-bold shadow-2xs hover:border-[#D95620] hover:text-[#D95620] transition-all"
            >
              <span>View All Tour Packages</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
