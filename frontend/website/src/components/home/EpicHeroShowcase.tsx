'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  ShieldCheck,
  Star,
  Users,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Play,
  Sparkles,
} from 'lucide-react';
import { TourPackage } from '@/constants/toursData';
import { fetchLiveTourPackages } from '@/services/tours.service';
import { useAutoRefresh } from '@/hooks/useRealtimeSync';
import { getUpcomingBatchInfo, UpcomingBatchInfo } from '@/utils/upcomingBatches';

export interface HeroSlideItem {
  id: string;
  image: string;
  cardImage: string;
  tag: string;
  headingPrefix: string;
  headingHighlight: string;
  subDestinations: string;
  cardTitle: string;
  cardTag: string;
  title: string;
  subtitle: string;
  slug: string;
  price: string;
  deposit: string;
  defaultDate: string;
  upcomingBatch?: UpcomingBatchInfo;
}

const DEFAULT_HERO_SLIDES: HeroSlideItem[] = [
  {
    id: 'mumbai-ujjain',
    image: '/images/tours/hero_maheshwar_ujjain_sunset.jpg',
    cardImage: '/images/tours/card_ujjain_mahakal.jpg',
    tag: 'SPIRITUAL JOURNEYS',
    headingPrefix: 'Mumbai to Ujjain',
    headingHighlight: 'Mahakal',
    subDestinations: 'Omkareshwar  •  Jyotirlinga  •  Maheshwar',
    cardTitle: 'Ujjain Mahakal Yatra',
    cardTag: 'Spiritual Bliss Awaits',
    title: 'Mumbai to Ujjain Mahakal | Omkareshwar Jyotirlinga | Maheshwar',
    subtitle: 'A divine journey to the sacred cities of faith and peace. Experience holy Bhasma Aarti, Mahakal Corridor, and sacred Narmada Ghats.',
    slug: 'mumbai-ujjain-mahakal-omkareshwar-maheshwar',
    price: '₹7,499',
    deposit: '₹2,999',
    defaultDate: '16 Oct – 19 Oct',
  },
  {
    id: 'kedarnath-trip',
    image: '/images/tours/card_kedarnath_himalayas.jpg',
    cardImage: '/images/tours/card_kedarnath_himalayas.jpg',
    tag: 'HIMALAYAN PILGRIMAGE',
    headingPrefix: 'Divine Yatra to',
    headingHighlight: 'Kedarnath',
    subDestinations: 'Rishikesh  •  Guptkashi  •  Tungnath',
    cardTitle: 'Kedarnath Yatra',
    cardTag: 'Divine Journey',
    title: 'Divine Himalayan Kedarnath Yatra | Valley of Gods',
    subtitle: 'Sacred pilgrimage to the highest Jyotirlinga of Lord Shiva amidst breathtaking snow-capped Himalayan peaks and divine serenity.',
    slug: 'krishna-yatra-vrindavan-mathura-khatu-shyam-ujjain',
    price: '₹11,999',
    deposit: '₹2,999',
    defaultDate: '23 Oct – 26 Oct',
  },
  {
    id: 'omkareshwar-trip',
    image: '/images/tours/card_omkareshwar_temple.jpg',
    cardImage: '/images/tours/card_omkareshwar_temple.jpg',
    tag: 'SACRED NARMADA YATRA',
    headingPrefix: 'Holy Darshan of',
    headingHighlight: 'Omkareshwar',
    subDestinations: 'Mamleshwar  •  Mandhata Island  •  Maheshwar Fort',
    cardTitle: 'Omkareshwar Yatra',
    cardTag: 'Peace in Devotion',
    title: 'Omkareshwar Jyotirlinga & Maheshwar Rajwada Pilgrimage',
    subtitle: 'Seek inner peace on the sacred Om-shaped Mandhata island surrounded by the holy waters and temple bells of river Narmada.',
    slug: '3-jyotirlinga-yatra-ujjain-omkareshwar-ghrishneshwar',
    price: '₹6,499',
    deposit: '₹1,999',
    defaultDate: '30 Oct – 02 Nov',
  },
  {
    id: 'somnath-girnar',
    image: '/images/tours/card_somnath_temple.jpg',
    cardImage: '/images/tours/card_somnath_temple.jpg',
    tag: 'COASTAL JYOTIRLINGA',
    headingPrefix: 'Pune to Girnar &',
    headingHighlight: 'Somnath',
    subDestinations: 'Dwarkadhish  •  Bet Dwarka  •  Statue of Unity',
    cardTitle: 'Somnath & Dwarka',
    cardTag: 'Sacred Coast Pilgrimage',
    title: 'Pune to Girnar Mountain | Dwarka & Somnath Jyotirlinga',
    subtitle: 'Sacred coastal pilgrimage covering divine Girnar Mountain, holy Dwarkadhish temple, Somnath Jyotirlinga & the Statue of Unity.',
    slug: 'pune-to-girnar-dwarka-somnath-jyotirlinga',
    price: '₹11,999',
    deposit: '₹2,999',
    defaultDate: '06 Nov – 11 Nov',
  },
  {
    id: 'sanwaliya-seth',
    image: '/images/tours/khatu_shyam_salasar_tour.jpg',
    cardImage: '/images/tours/khatu_shyam_salasar_tour.jpg',
    tag: 'DIVINE BLESSINGS YATRA',
    headingPrefix: 'Pune to Sanwaliya &',
    headingHighlight: 'Khatu Shyam',
    subDestinations: 'Salasar Balaji  •  Sanwaliya Seth  •  Khatu Dham',
    cardTitle: 'Sanwaliya & Salasar',
    cardTag: 'Miraculous Darshan',
    title: 'Pune to Sanwaliya Seth | Salasar Balaji | Khatu Shyam Baba',
    subtitle: 'Receive miraculous divine blessings at holy Khatu Shyam Baba, Sanwaliya Seth Mandir, and revered Salasar Balaji Dham in AC coach.',
    slug: 'pune-to-sanwaliya-seth---khatu-shyam-babaujjain-mahakal',
    price: '₹7,999',
    deposit: '₹1,999',
    defaultDate: '14 Nov – 18 Nov',
  },
];

const AUTO_SCROLL_DURATION = 4500; // 4.5 seconds per slide transition

interface EpicHeroShowcaseProps {
  packages?: TourPackage[];
}

// Helper to convert any TourPackage into a HeroSlideItem
function convertPackageToHeroSlide(pkg: TourPackage, fallbackSlide?: HeroSlideItem): HeroSlideItem {
  const upcomingBatch = getUpcomingBatchInfo(pkg.batchDates, pkg.durationDays);
  let dateLabel = fallbackSlide?.defaultDate || 'Upcoming Departures';
  if (upcomingBatch?.label) {
    dateLabel = upcomingBatch.label;
  } else if (pkg.batchDates && pkg.batchDates.length > 0 && pkg.batchDates[0]?.label) {
    dateLabel = pkg.batchDates[0].label;
  } else if (pkg.datesLabel) {
    dateLabel = pkg.datesLabel;
  }

  const image = fallbackSlide?.image || pkg.image || '/images/tours/card_omkareshwar_temple.jpg';
  const cardImage = fallbackSlide?.cardImage || (Array.isArray(pkg.gallery) && pkg.gallery[0]) || image;

  const titleParts = (pkg.title || '').split(/[–|-]/);
  const mainName = fallbackSlide?.headingHighlight || titleParts[0]?.trim() || pkg.destination || 'Sacred Pilgrimage';
  const subDestinations = fallbackSlide?.subDestinations || (
    pkg.sites && pkg.sites.length > 0 
      ? pkg.sites.slice(0, 3).join('  •  ')
      : (pkg.subtitle || pkg.destination || 'Holy Dham Darshan')
  );

  return {
    id: fallbackSlide?.id || pkg.slug || pkg.id,
    image,
    cardImage,
    tag: fallbackSlide?.tag || `${pkg.durationDays || 3} DAYS • ${pkg.state?.toUpperCase() || 'SACRED YATRA'}`,
    headingPrefix: fallbackSlide?.headingPrefix || 'Sacred Pilgrimage to',
    headingHighlight: mainName,
    subDestinations,
    cardTitle: fallbackSlide?.cardTitle || mainName,
    cardTag: fallbackSlide?.cardTag || (pkg.durationLabel || `${pkg.durationDays}D / ${pkg.durationNights}N Yatra`),
    title: pkg.title || fallbackSlide?.title || 'Pilgrimage Tour',
    subtitle: pkg.overview || pkg.subtitle || fallbackSlide?.subtitle || 'Divine journey to sacred pilgrimage sites.',
    slug: pkg.slug || fallbackSlide?.slug || '',
    price: pkg.priceDisplay
      ? pkg.priceDisplay.replace(' per person', '')
      : (fallbackSlide?.price || `₹${(pkg.basePrice || 6499).toLocaleString('en-IN')}`),
    deposit: pkg.advanceLabel
      ? pkg.advanceLabel.replace(' Advance', '')
      : (fallbackSlide?.deposit || `₹${(pkg.depositPrice || 1999).toLocaleString('en-IN')}`),
    defaultDate: dateLabel,
    upcomingBatch,
  };
}

export default function EpicHeroShowcase({ packages: initialPackages }: EpicHeroShowcaseProps = {}) {
  const router = useRouter();
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [carouselStartIndex, setCarouselStartIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [livePackages, setLivePackages] = useState<TourPackage[]>(initialPackages || []);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync with live packages from database / backend
  const loadPackages = useCallback(() => {
    fetchLiveTourPackages(true).then((pkgs) => {
      if (Array.isArray(pkgs) && pkgs.length > 0) {
        setLivePackages(pkgs);
      }
    });
  }, []);

  useEffect(() => {
    if (initialPackages && initialPackages.length > 0) {
      setLivePackages(initialPackages);
    } else {
      loadPackages();
    }
  }, [initialPackages, loadPackages]);

  useAutoRefresh(loadPackages, ['TOURS_UPDATED'], 8000);

  // Dynamically merge live packages from backend into the hero slides
  const heroSlides = useMemo(() => {
    // 1. Check for packages explicitly toggled in Admin Panel (isUpcomingHero === true or local storage sync)
    const upcomingSelectedPackages = livePackages.filter((p) => {
      if (!p) return false;
      if (p.isUpcomingHero === true) return true;
      if (typeof window !== 'undefined') {
        try {
          const stored = localStorage.getItem(`aarambha_upcoming_hero_${p.slug || p.id}`);
          if (stored === 'true') return true;
        } catch (_e) {}
      }
      return false;
    });

    // 2. If admin has toggled packages to show in upcoming hero, prioritize them
    if (upcomingSelectedPackages.length > 0) {
      const selectedSlides = upcomingSelectedPackages.map((pkg) => {
        const fallback = DEFAULT_HERO_SLIDES.find(
          (s) => s.slug === pkg.slug || pkg.slug?.includes(s.id) || s.id.includes(pkg.slug)
        );
        return convertPackageToHeroSlide(pkg, fallback);
      });

      // Ensure at least 3 slides exist for the horizontal carousel view
      if (selectedSlides.length < 3) {
        const remainingDefaultSlides = DEFAULT_HERO_SLIDES.filter(
          (defSlide) => !selectedSlides.some((sel) => sel.slug === defSlide.slug || sel.id === defSlide.id)
        ).map((defaultSlide) => {
          const match = livePackages.find((p) => p && (p.slug === defaultSlide.slug || p.id === defaultSlide.id));
          return match ? convertPackageToHeroSlide(match, defaultSlide) : defaultSlide;
        });

        return [...selectedSlides, ...remainingDefaultSlides];
      }

      return selectedSlides;
    }

    // 3. Fallback: If no packages are explicitly toggled, use default hero slides merged with live packages
    return DEFAULT_HERO_SLIDES.map((defaultSlide) => {
      const match = livePackages.find((p) => {
        if (!p) return false;
        if (defaultSlide.id === 'mumbai-ujjain') {
          return (
            p.slug?.includes('mumbai-ujjain') ||
            p.id?.includes('mumbai-ujjain') ||
            (p.title?.toLowerCase().includes('mumbai') && p.title?.toLowerCase().includes('ujjain'))
          );
        }
        if (defaultSlide.id === 'kedarnath-trip') {
          return (
            p.slug?.includes('krishna') ||
            p.slug?.includes('kedarnath') ||
            p.title?.toLowerCase().includes('vrindavan') ||
            p.title?.toLowerCase().includes('kedarnath')
          );
        }
        if (defaultSlide.id === 'omkareshwar-trip') {
          return (
            p.slug?.includes('jyotirlinga-yatra') ||
            p.title?.toLowerCase().includes('3 jyotirlinga') ||
            p.title?.toLowerCase().includes('omkareshwar')
          );
        }
        if (defaultSlide.id === 'somnath-girnar') {
          return (
            p.slug?.includes('girnar') ||
            p.id === 'girnar-trip' ||
            p.title?.toLowerCase().includes('girnar') ||
            p.title?.toLowerCase().includes('somnath')
          );
        }
        if (defaultSlide.id === 'sanwaliya-seth') {
          return (
            p.slug?.includes('sanwaliya') ||
            p.id === 'sanwaliya-seth' ||
            p.title?.toLowerCase().includes('sanwaliya')
          );
        }
        return false;
      });

      if (!match) return defaultSlide;
      return convertPackageToHeroSlide(match, defaultSlide);
    });
  }, [livePackages]);

  // Automatic slideshow transition
  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % heroSlides.length);
      setCarouselStartIndex((prev) => (prev + 1) % heroSlides.length);
    }, AUTO_SCROLL_DURATION);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, heroSlides.length]);

  const handlePrev = () => {
    setActiveSlideIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    setCarouselStartIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNext = () => {
    setActiveSlideIndex((prev) => (prev + 1) % heroSlides.length);
    setCarouselStartIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const handleSelectCard = (index: number) => {
    setActiveSlideIndex(index);
  };

  // Mobile Touch Swipe Handlers
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.targetTouches[0].clientX;
    touchStartYRef.current = e.targetTouches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;

    const diffX = touchStartXRef.current - touchEndX;
    const diffY = touchStartYRef.current - touchEndY;

    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 40) {
      if (diffX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  const activeSlide = heroSlides[activeSlideIndex] || heroSlides[0];

  // Carousel visible slices (3 cards visible simultaneously on desktop)
  const visibleCards = useMemo(() => {
    const total = heroSlides.length;
    const cards = [];
    for (let i = 0; i < Math.min(total, 5); i++) {
      const idx = (carouselStartIndex + i) % total;
      cards.push({ slide: heroSlides[idx], originalIndex: idx });
    }
    return cards;
  }, [heroSlides, carouselStartIndex]);

  return (
    <section
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full min-h-[92vh] lg:min-h-screen bg-[#070B12] text-white flex flex-col justify-between overflow-hidden select-none font-sans"
    >
      {/* ─── 1. BREATHTAKING CINEMATIC BACKGROUND PHOTOGRAPHY ─── */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        {heroSlides.map((slide, idx) => {
          const isActive = idx === activeSlideIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out will-change-[opacity] ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-[72%_center] sm:object-center lg:object-[center_right] filter brightness-[0.92] contrast-[1.08] transition-transform duration-[8000ms] ease-out scale-100"
                loading={idx === 0 ? 'eager' : 'lazy'}
                onError={(e) => {
                  (e.target as HTMLElement).setAttribute(
                    'src',
                    '/images/tours/hero_maheshwar_ujjain_sunset.jpg'
                  );
                }}
              />
            </div>
          );
        })}

        {/* Cinematic Vignette Overlays for Razor-Sharp Typography & Temple Visibility */}
        {/* Soft directional gradient on mobile so illuminated temple shines through; left contrast bar on desktop */}
        <div className="absolute inset-0 z-20 bg-gradient-to-b from-[#070B12]/80 via-[#070B12]/25 to-[#070B12]/85 md:bg-gradient-to-r md:from-[#070B12]/95 md:via-[#070B12]/75 md:to-transparent md:w-[65%] pointer-events-none" />
        
        {/* Top Vignette for Transparent Header */}
        <div className="absolute top-0 inset-x-0 h-28 sm:h-40 bg-gradient-to-b from-[#070B12]/85 via-[#070B12]/30 to-transparent z-20 pointer-events-none" />
        
        {/* Bottom Ambient Scrim for Carousel and Trust Strip */}
        <div className="absolute bottom-0 inset-x-0 h-56 sm:h-96 bg-gradient-to-t from-[#070B12] via-[#070B12]/60 to-transparent z-20 pointer-events-none" />

        {/* ─── CONCENTRIC CELESTIAL GOLD ARCS (Art-Directed Editorial Geometry from Reference) ─── */}
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] pointer-events-none z-20 hidden md:block">
          <div className="absolute inset-0 rounded-full border border-[#D8B77A]/20" />
          <div className="absolute inset-20 rounded-full border border-[#D8B77A]/15" />
          <div className="absolute inset-40 rounded-full border border-[#D8B77A]/10" />
        </div>
        <div className="absolute -bottom-48 -right-36 w-[680px] h-[680px] pointer-events-none z-20 hidden md:block">
          <div className="absolute inset-0 rounded-full border border-[#D8B77A]/15" />
          <div className="absolute inset-24 rounded-full border border-[#D8B77A]/10" />
        </div>
      </div>

      {/* ─── 2. MAIN EDITORIAL CONTENT (LEFT-ALIGNED) ─── */}
      <div className="relative z-30 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-12 pt-24 sm:pt-32 lg:pt-36 flex-1 flex flex-col justify-center">
        <div className="max-w-2xl lg:max-w-3xl space-y-3 sm:space-y-5 animate-fade-in">
          
          {/* Subtle Category Line + Tracked Uppercase Tag */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="w-7 sm:w-9 h-[1.5px] bg-[#D8B77A]" />
            <span className="text-[10px] sm:text-xs font-semibold tracking-[0.22em] sm:tracking-[0.28em] text-[#D8B77A] uppercase font-sans">
              {activeSlide.tag}
            </span>

            {/* Dynamic Live Batch Pill if Available */}
            {activeSlide.upcomingBatch && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[10px] sm:text-[11px] font-semibold tracking-tight shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="truncate max-w-[180px] sm:max-w-none">{activeSlide.upcomingBatch.badgeText}</span>
              </span>
            )}
          </div>

          {/* Stately Editorial Heading (Soft Ivory Serif + Glorious Saffron-Orange Display) */}
          <div className="space-y-0.5">
            <h1 className="text-2xl sm:text-5xl lg:text-[58px] xl:text-[66px] font-editorial font-normal tracking-tight text-white leading-[1.12] drop-shadow-md">
              {activeSlide.headingPrefix}
            </h1>
            <span className="text-4xl sm:text-7xl lg:text-[84px] xl:text-[98px] font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FF7A29] via-[#F0722E] to-[#E05315] drop-shadow-xl leading-[1.0] block">
              {activeSlide.headingHighlight}
            </span>
          </div>

          {/* Refined Supporting Destinations Subline */}
          <p className="text-xs sm:text-lg lg:text-xl font-editorial text-white/90 tracking-wide drop-shadow-xs">
            {activeSlide.subDestinations}
          </p>

          {/* Short Supporting Description (Clamped on Mobile for Cinematic Picture Visibility) */}
          <p className="text-xs sm:text-sm text-white/80 max-w-lg leading-relaxed font-light font-sans line-clamp-2 sm:line-clamp-none">
            {activeSlide.subtitle}
          </p>

          {/* Dual CTAs (Prominent Saffron Pill + Circular Itinerary Trigger) */}
          <div className="flex items-center gap-3 pt-2 sm:pt-4">
            
            {/* Primary Orange Booking CTA */}
            <button
              type="button"
              onClick={() => router.push(`/tours-travels/${activeSlide.slug}`)}
              className="px-5 sm:px-8 py-3 sm:py-3.5 rounded-full bg-gradient-to-r from-[#FF7A29] to-[#E05315] hover:from-[#E05315] hover:to-[#C6440C] text-white text-xs sm:text-sm font-bold shadow-lg shadow-[#E05315]/30 flex items-center gap-2 transition-all cursor-pointer active:scale-95 group shrink-0"
            >
              <span>Book This Tour</span>
              <ArrowRight className="w-3.5 sm:w-4 h-3.5 sm:h-4 text-white group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Secondary Itinerary Action */}
            <button
              type="button"
              onClick={() => router.push(`/tours-travels/${activeSlide.slug}`)}
              className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-full flex items-center gap-2 text-white/90 hover:text-white transition-all text-xs sm:text-sm font-semibold hover:bg-white/10 cursor-pointer active:scale-95 group shrink-0"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/40 group-hover:border-white/80 flex items-center justify-center transition-colors bg-black/20">
                <Play className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-white fill-white translate-x-0.5" />
              </div>
              <span>View Itinerary</span>
            </button>

          </div>

        </div>
      </div>

      {/* ─── 3. UPCOMING TRIPS – INTERACTIVE HORIZONTAL CAROUSEL ─── */}
      <div className="relative z-30 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-12 mt-6 lg:mt-6 mb-4 sm:mb-6">
        
        {/* Floating Refined Translucent Dark Panel (Exact Match to Design Reference) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="bg-[#0A101D]/80 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 sm:p-5 shadow-2xl relative"
        >
          {/* Showcase Header: Orange Dot + Section Title + Thin Rule + Arrow Controls */}
          <div className="flex items-center justify-between pb-2.5 sm:pb-3.5 mb-2.5 sm:mb-3.5 border-b border-white/10">
            
            <div className="flex items-center gap-2 sm:gap-2.5 flex-1 mr-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF7A29] shrink-0 animate-pulse" />
              <span className="text-[11px] sm:text-[13px] font-bold tracking-[0.2em] sm:tracking-[0.22em] text-white uppercase font-sans">
                UPCOMING TRIPS
              </span>
              <div className="h-[1px] bg-white/15 flex-1 ml-3 hidden sm:block" />
            </div>

            {/* Circular Previous / Next Arrow Navigation */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous Trip"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/20 bg-white/5 hover:bg-white/20 hover:border-white/40 text-white flex items-center justify-center transition-all cursor-pointer active:scale-90"
              >
                <ChevronLeft className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next Trip"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/20 bg-white/5 hover:bg-white/20 hover:border-white/40 text-white flex items-center justify-center transition-all cursor-pointer active:scale-90"
              >
                <ChevronRight className="w-3.5 sm:w-4 h-3.5 sm:h-4" />
              </button>
            </div>

          </div>

          {/* Cards Showcase Grid (Horizontal Touch Slider on Mobile, 3 Cards on Desktop) */}
          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1">
            {visibleCards.slice(0, 3).map(({ slide, originalIndex }) => {
              const isCardActive = originalIndex === activeSlideIndex;
              return (
                <div
                  key={`${slide.id}-${originalIndex}`}
                  onClick={() => handleSelectCard(originalIndex)}
                  className={`group relative w-[78vw] max-w-[280px] sm:max-w-none sm:w-auto shrink-0 snap-center h-36 sm:h-44 lg:h-48 rounded-xl overflow-hidden cursor-pointer border transition-all duration-300 ${
                    isCardActive
                      ? 'border-[#FF7A29] shadow-lg shadow-[#FF7A29]/20 scale-[1.01]'
                      : 'border-white/15 hover:border-white/35 hover:scale-[1.01]'
                  }`}
                >
                  {/* Destination Photography */}
                  <img
                    src={slide.cardImage || slide.image}
                    alt={slide.cardTitle}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLElement).setAttribute(
                        'src',
                        '/images/tours/mumbai_ujjain_omkareshwar_tour.jpg'
                      );
                    }}
                  />

                  {/* Dark Scrim Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />

                  {/* Top Right Date Badge */}
                  <div className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 z-10">
                    <span className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-[11px] font-medium tracking-tight">
                      <Calendar className="w-3 h-3 text-[#FF7A29]" />
                      <span>{slide.defaultDate}</span>
                    </span>
                  </div>

                  {/* Bottom Trip Title & Subtitle + Arrow */}
                  <div className="absolute bottom-0 inset-x-0 p-2.5 sm:p-3.5 z-10 flex items-end justify-between gap-2">
                    <div className="space-y-0.5 min-w-0">
                      <h4 className="font-serif font-bold text-white text-xs sm:text-base leading-tight group-hover:text-[#FF7A29] transition-colors truncate">
                        {slide.cardTitle}
                      </h4>
                      <p className="text-[10px] sm:text-[11px] text-white/70 font-light truncate">
                        {slide.cardTag}
                      </p>
                    </div>

                    {/* Circular Action Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/tours-travels/${slide.slug}`);
                      }}
                      className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-black/40 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white shrink-0 group-hover:bg-[#FF7A29] group-hover:border-[#FF7A29] transition-all cursor-pointer active:scale-90"
                      title="Explore Itinerary"
                    >
                      <ArrowRight className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-white" />
                    </button>
                  </div>

                  {/* Active Slide Subtle Bottom Indicator */}
                  {isCardActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#FF7A29]" />
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* ─── 4. BOTTOM TRUST & CREDIBILITY STRIP (Minimal Line-Art Aesthetic) ─── */}
      <div className="relative z-30 w-full border-t border-white/10 bg-[#070B12]/85 backdrop-blur-md py-3.5 sm:py-4 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center sm:justify-around gap-y-2.5 gap-x-6 sm:gap-x-8 text-xs text-white/85 font-sans">
          
          {/* 1. Star Rating */}
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-[#D8B77A] fill-[#D8B77A]" />
            <span>
              <strong className="font-bold text-white text-[13px]">4.9/5</strong> (1,200+ Yatris)
            </span>
          </div>

          <span className="hidden sm:inline w-[1px] h-3.5 bg-white/20" />

          {/* 2. Commercial Tourist Fleet */}
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#D8B77A]" />
            <span className="font-medium text-white/90">Commercial Tourist Fleet</span>
          </div>

          <span className="hidden sm:inline w-[1px] h-3.5 bg-white/20" />

          {/* 3. Confirmed Departures */}
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#D8B77A]" />
            <span className="font-medium text-white/90">100% Confirmed Departures</span>
          </div>

        </div>
      </div>

    </section>
  );
}
