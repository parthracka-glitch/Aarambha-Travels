'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Users,
  Fuel,
  Gauge,
  Sparkles,
} from 'lucide-react';
import { CarVehicle } from '@/constants/carsData';

interface SelfDriveFleetSectionProps {
  cars: CarVehicle[];
  onRentCar: (car: CarVehicle) => void;
}

// Helper to determine clean luxury category badges matching reference design
function getVehicleCategoryBadge(car: CarVehicle): string {
  const str = `${car.id || ''} ${car.name || ''} ${car.category || ''}`.toLowerCase();
  if (str.includes('thar')) return '4x4 Hardtop Off-Roader';
  if (str.includes('fortuner')) return 'Full-Size Luxury SUV';
  if (str.includes('swift-black') || str.includes('swift black')) return 'Sporty Hatchback';
  if (str.includes('ertiga')) return 'Spacious 7-Seater MUV';
  if (str.includes('dzire')) return 'Executive Compact Sedan';
  if (str.includes('wagonr')) return 'Tallboy Efficient Hatchback';
  return car.category || 'Self-Drive Vehicle';
}

export default function SelfDriveFleetSection({ cars, onRentCar }: SelfDriveFleetSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Responsive items-per-page calculation
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsTablet(width >= 768 && width < 1280);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const visibleCardsCount = isMobile ? 1 : isTablet ? 2 : 3;

  // Ensure top 3 featured fleet vehicles (Swift Black 2026, Thar Diesel 2023, Fortuner 2017) are ordered first
  const sortedCars = React.useMemo(() => {
    if (!cars || cars.length === 0) return [];

    const swift = cars.find(c => c.id === 'swift-black-2026' || c.name?.toLowerCase().includes('swift black'));
    const thar = cars.find(c => c.id === 'thar-diesel-2023' || c.name?.toLowerCase().includes('thar'));
    const fortuner = cars.find(c => c.id === 'fortuner-2017' || c.name?.toLowerCase().includes('fortuner'));

    const ordered = [swift, thar, fortuner].filter(Boolean) as CarVehicle[];
    for (const c of cars) {
      if (!ordered.some(o => o.id === c.id)) {
        ordered.push(c);
      }
    }
    return ordered;
  }, [cars]);

  const maxIndex = Math.max(0, sortedCars.length - visibleCardsCount);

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

  const totalPages = Math.min(3, Math.max(1, maxIndex + 1));
  const activeDotIndex = Math.min(
    totalPages - 1,
    Math.round((currentIndex / (maxIndex || 1)) * (totalPages - 1))
  );

  return (
    <section className="relative py-16 sm:py-20 bg-[#FAF7F2] border-b border-[#EDE2D0] overflow-hidden select-none font-sans">
      
      {/* ─── DELICATE SCENIC MOUNTAIN ROAD BACKGROUND WATERMARK ─── */}
      <div className="absolute top-0 left-0 bottom-0 w-80 pointer-events-none opacity-[0.06] select-none">
        <svg width="320" height="420" viewBox="0 0 320 420" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M-50 420 C 50 350, 180 320, 120 220 C 80 140, 240 120, 200 40 L 0 0 Z"
            fill="#C65A2E"
          />
          <path
            d="M-30 420 C 70 360, 160 300, 140 210 C 110 130, 220 100, 210 20"
            stroke="#1F1916"
            strokeWidth="3"
            strokeDasharray="6 6"
            fill="none"
          />
        </svg>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-12">
        
        {/* ─── SECTION HEADER ─── */}
        <div className="flex flex-col items-center justify-center text-center relative">
          
          {/* Top Pill Badge with Car Icon & Delicate Lines */}
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 sm:w-12 h-px bg-[#E2D5C3]" />
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5EDE4] border border-[#E7D9C9] text-[11px] sm:text-xs font-bold text-[#C65A2E] shadow-2xs">
              <span className="text-xs">🚗</span>
              <span>Our Fleet</span>
            </div>
            <span className="w-8 sm:w-12 h-px bg-[#E2D5C3]" />
          </div>

          {/* Large Editorial Headline */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#1F1916] tracking-tight leading-tight">
            Premium Self-Drive <span className="text-[#D95620] font-serif italic">Fleet</span>
          </h2>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-[#756B63] mt-2 max-w-xl font-normal leading-relaxed">
            Drive your own way with our well-maintained vehicles.
          </p>

          {/* "View All Vehicles" on Desktop Aligned to the Right */}
          <div className="hidden md:block absolute right-0 bottom-1">
            <Link
              href="/car-rentals"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#1F1916] hover:text-[#D95620] transition-colors group"
            >
              <span>View All Vehicles</span>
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
            aria-label="Previous Vehicle"
            className="hidden sm:flex absolute -left-2 lg:-left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 lg:w-11 lg:h-11 rounded-full bg-white border border-[#E8DEC8] text-[#493B34] hover:text-[#D95620] hover:border-[#D95620] shadow-md hover:shadow-lg items-center justify-center transition-all cursor-pointer active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={handleNext}
            aria-label="Next Vehicle"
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
              {sortedCars.map((car) => {
                const categoryBadge = getVehicleCategoryBadge(car);

                return (
                  <div
                    key={car.id}
                    className="px-2.5 sm:px-3 shrink-0"
                    style={{ width: `${100 / visibleCardsCount}%` }}
                  >
                    <div className="h-full bg-white rounded-2xl border border-[#EDE2D0] hover:border-[#E8B9A5] shadow-2xs hover:shadow-xl transition-all duration-300 p-4 sm:p-5 flex flex-col justify-between group relative overflow-hidden">
                      
                      {/* Top: Vehicle Image Box */}
                      <div className="relative w-full h-44 sm:h-48 bg-gradient-to-b from-[#FAF8F5] to-white rounded-xl overflow-hidden flex items-center justify-center p-3 border border-[#F0EAE1]">
                        {/* Floating Category Badge Top-Left */}
                        <div className="absolute top-2.5 left-2.5 z-20">
                          <span className="px-2.5 py-1 rounded-md bg-[#1F1916] text-white text-[10px] font-bold tracking-wide uppercase shadow-xs">
                            {categoryBadge}
                          </span>
                        </div>

                        {/* Vehicle Image */}
                        <img
                          src={car.image}
                          alt={car.name}
                          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
                        />
                      </div>

                      {/* Middle: Vehicle Details */}
                      <div className="pt-4 space-y-2.5 flex-1">
                        {/* Vehicle Name */}
                        <h3 className="font-serif text-lg sm:text-[19px] font-bold text-[#1F1916] leading-snug group-hover:text-[#D95620] transition-colors">
                          {car.name}
                        </h3>

                        {/* Specifications Line */}
                        <div className="flex items-center gap-1.5 text-xs text-[#756B63] font-medium flex-wrap">
                          <span className="inline-flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-[#8C7E74]" />
                            <span>{car.specs.passengers} Seater</span>
                          </span>
                          <span className="text-[#C5B7A9]">•</span>
                          <span>{car.specs.transmission}</span>
                          <span className="text-[#C5B7A9]">•</span>
                          <span>{car.specs.fuelType}</span>
                        </div>

                        {/* Benefit Chips */}
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <span className="px-2.5 py-1 rounded-md bg-[#FCE8DA] text-[#D95620] text-[11px] font-bold border border-[#F5D5BF]">
                            Zero Security Deposit
                          </span>
                          <span className="px-2.5 py-1 rounded-md bg-[#F4EFEB] text-[#55473F] text-[11px] font-medium border border-[#E8DEC8]">
                            Doorstep Delivery
                          </span>
                        </div>
                      </div>

                      {/* Bottom: Pricing & Rent Car Action */}
                      <div className="pt-4 mt-3 border-t border-[#EDE2D0]/70 flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] text-[#8C7E74] uppercase tracking-wider block font-semibold">
                            Daily Rate
                          </span>
                          <span className="text-lg sm:text-xl font-black text-[#1F1916] font-serif">
                            ₹{car.pricePerDay.toLocaleString('en-IN')}{' '}
                            <span className="text-xs font-normal text-[#8C7E74]">/day</span>
                          </span>
                        </div>

                        <button
                          onClick={() => onRentCar(car)}
                          className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl bg-[#D95620] hover:bg-[#B94514] text-white text-xs font-bold shadow-xs hover:shadow-md transition-all active:scale-95 cursor-pointer"
                        >
                          <span>Rent Car</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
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
                aria-label={`Go to vehicle slide page ${dotIdx + 1}`}
                className={`transition-all duration-300 cursor-pointer ${
                  dotIdx === activeDotIndex
                    ? 'w-7 h-2.5 rounded-full bg-[#D95620]'
                    : 'w-2.5 h-2.5 rounded-full bg-[#E5D7C7] hover:bg-[#D5C5B3]'
                }`}
              />
            ))}
          </div>

          {/* Mobile "View All Vehicles" CTA */}
          <div className="block md:hidden text-center mt-6">
            <Link
              href="/car-rentals"
              className="inline-flex items-center gap-2 px-6 h-10 rounded-xl bg-white border border-[#D5C6B5] text-[#1F1916] text-xs font-bold shadow-2xs hover:border-[#D95620] hover:text-[#D95620] transition-all"
            >
              <span>View All Vehicles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
