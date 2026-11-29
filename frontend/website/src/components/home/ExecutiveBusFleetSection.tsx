'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Bus } from 'lucide-react';

interface BusFleetItem {
  id: string;
  name: string;
  badge: string;
  rate: string;
  image: string;
  description: string;
  link: string;
}

const BUS_FLEET_ITEMS: BusFleetItem[] = [
  {
    id: 'force-urbania',
    name: 'Force Urbania (Luxury AC)',
    badge: '17 Seater',
    rate: '₹28 / KM',
    image: '/images/fleet/bus_urbania.jpg',
    description: 'Reclining leather seats, panoramic windows, ambient lighting, dual AC, and spacious luggage bay.',
    link: '/bus-rentals',
  },
  {
    id: 'force-traveller',
    name: 'Force Traveller (Executive)',
    badge: '26 Seater',
    rate: '₹32 / KM',
    image: '/images/fleet/bus_25_seater.jpg',
    description: '2x2 pushback seats, individual AC vents, charging points, and experienced driver.',
    link: '/bus-rentals',
  },
  {
    id: 'bharatbenz-coach',
    name: 'BharatBenz Luxury Coach',
    badge: '32 - 45 Seater',
    rate: '₹42 – ₹55 / KM',
    image: '/images/fleet/bus_35_seater.jpg',
    description: 'Air suspension, pneumatic pushback seats, surround audio system, and climate control interiors.',
    link: '/bus-rentals',
  },
];

export default function ExecutiveBusFleetSection() {
  return (
    <section className="relative py-16 sm:py-20 bg-[#FAF7F2] border-b border-[#EDE2D0] overflow-hidden select-none font-sans">
      
      {/* ─── DELICATE SCENIC MOUNTAIN & BOTANICAL BACKGROUND WATERMARKS ─── */}
      {/* Mountain watermark top-left */}
      <div className="absolute top-0 left-0 w-72 pointer-events-none opacity-[0.05] select-none">
        <svg width="280" height="240" viewBox="0 0 280 240" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 240 L60 120 L130 190 L190 70 L280 240 Z" fill="#C65A2E" />
          <path d="M120 240 L170 140 L230 240 Z" fill="#D95620" opacity="0.6" />
        </svg>
      </div>

      {/* Botanical leaves accent on bottom left */}
      <div className="absolute bottom-2 left-2 pointer-events-none opacity-30 select-none">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 90 Q 30 50, 70 30 Q 50 60, 10 90 Z" fill="#C65A2E" opacity="0.3" />
          <path d="M10 90 Q 50 40, 85 20 Q 60 70, 10 90 Z" fill="#E8B9A5" opacity="0.4" />
        </svg>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-12">
        
        {/* ─── SECTION HEADER ─── */}
        <div className="flex flex-col items-center justify-center text-center">
          {/* Top Pill Badge with Bus Icon */}
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-8 sm:w-12 h-px bg-[#E2D5C3]" />
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5EDE4] border border-[#E7D9C9] text-[11px] sm:text-xs font-bold text-[#C65A2E] shadow-2xs">
              <Bus className="w-3.5 h-3.5 text-[#C65A2E]" />
              <span>Our Fleet</span>
            </div>
            <span className="w-8 sm:w-12 h-px bg-[#E2D5C3]" />
          </div>

          {/* Large Editorial Headline */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#1F1916] tracking-tight leading-tight">
            Force Urbania, Travellers &amp; <span className="text-[#D95620] font-serif italic">Luxury Coaches</span>
          </h2>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-[#756B63] mt-2 max-w-xl font-normal leading-relaxed">
            Travel in comfort and style with our premium fleet.
          </p>
        </div>

        {/* ─── MAIN COMPOSITION: 3 VEHICLE CARDS ON LEFT + LARGE LUXURY COACH ON RIGHT ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: 3 Vehicle Information Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {BUS_FLEET_ITEMS.map((bus) => (
              <div
                key={bus.id}
                className="bg-white rounded-2xl border border-[#EDE2D0] hover:border-[#E8B9A5] shadow-2xs hover:shadow-xl transition-all duration-300 p-4 sm:p-5 flex flex-col justify-between group relative overflow-hidden"
              >
                <div>
                  {/* Top Bar: Capacity Badge & Per-KM Rate */}
                  <div className="flex items-center justify-between gap-1 mb-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#D95620] text-white text-[11px] font-bold shadow-xs">
                      {bus.badge}
                    </span>
                    <span className="text-xs font-black text-[#1F1916] tracking-tight">
                      {bus.rate}
                    </span>
                  </div>

                  {/* Vehicle Cutout Image Box */}
                  <div className="relative h-28 sm:h-32 w-full my-2 bg-gradient-to-b from-[#FAF8F5] to-white rounded-xl flex items-center justify-center p-2 overflow-hidden border border-[#F3ECE4]/80">
                    <img
                      src={bus.image}
                      alt={bus.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  </div>

                  {/* Vehicle Name */}
                  <h3 className="font-serif text-sm sm:text-[15px] font-bold text-[#1F1916] mt-2 leading-snug group-hover:text-[#D95620] transition-colors">
                    {bus.name}
                  </h3>

                  {/* Vehicle Description */}
                  <p className="text-[11px] text-[#756B63] mt-1.5 line-clamp-3 leading-relaxed">
                    {bus.description}
                  </p>
                </div>

                {/* Bottom Action: Calculate Trip Fare */}
                <div className="pt-3 mt-3 border-t border-[#EDE2D0]/60">
                  <Link
                    href={bus.link}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#D95620] hover:text-[#B94514] transition-colors group-hover:translate-x-0.5 duration-200"
                  >
                    <span>Calculate Trip Fare</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Large Premium Luxury Coach Photography Showcase */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-lg border border-[#EDE2D0] min-h-[300px] sm:min-h-[380px] lg:min-h-full group">
            <img
              src="/images/luxury_coach_aarambha.jpg"
              alt="Aarambha Luxury Coach Fleet"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {/* Subtle Gradient Overlay for Depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
            
            {/* Floating Brand Badge */}
            <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between text-white backdrop-blur-xs bg-black/40 p-3 rounded-xl border border-white/15">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#FCE8DA] font-bold block">
                  Commercial Tourist Fleet
                </span>
                <span className="font-serif text-sm sm:text-base font-bold text-white">
                  Aarambha Luxury Touring Coaches
                </span>
              </div>
              <Link
                href="/bus-rentals"
                className="px-3 py-1.5 rounded-lg bg-[#D95620] hover:bg-[#B94514] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                View Rates
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
