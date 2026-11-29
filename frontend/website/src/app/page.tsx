'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  Compass,
  Bus,
  Car,
  ArrowRight,
  ShieldCheck,
  Star,
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Users,
  Check,
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import EpicHeroShowcase from '@/components/home/EpicHeroShowcase';
import SpiritualJourneysSection from '@/components/home/SpiritualJourneysSection';
import SelfDriveFleetSection from '@/components/home/SelfDriveFleetSection';
import type { BookingModalItem } from '@/components/booking/BookingModal';
import { FLEET_VEHICLES, CarVehicle } from '@/constants/carsData';
import { TOUR_PACKAGES, TourPackage, SHARED_TOUR_CONTACT } from '@/constants/toursData';
import { fetchLiveTourPackages } from '@/services/tours.service';
import { fetchLiveFleetVehicles } from '@/services/fleet.service';
import { useAutoRefresh } from '@/hooks/useRealtimeSync';
import { getUpcomingBatchInfo } from '@/utils/upcomingBatches';

const BookingModal = dynamic(() => import('@/components/booking/BookingModal'), {
  ssr: false,
});

function getTopThreeFeaturedTours(tours: TourPackage[]): TourPackage[] {
  const mumbai = tours.find(t => 
    t.slug === 'mumbai-ujjain-mahakal-omkareshwar-maheshwar' || 
    t.id === 'mumbai-ujjain-mahakal-omkareshwar-maheshwar' ||
    (t.title?.toLowerCase().includes('mumbai') && t.title?.toLowerCase().includes('ujjain'))
  );
  const sanwaliya = tours.find(t => 
    t.slug.includes('sanwaliya') || 
    t.id.includes('sanwaliya') || 
    t.title?.toLowerCase().includes('sanwaliya')
  );
  const girnar = tours.find(t => 
    t.slug.includes('girnar') || 
    t.id.includes('girnar') || 
    t.title?.toLowerCase().includes('girnar')
  );

  const selected = [mumbai, sanwaliya, girnar].filter(Boolean) as TourPackage[];
  if (selected.length < 3) {
    for (const t of tours) {
      if (!selected.some(s => s.id === t.id || s.slug === t.slug)) {
        selected.push(t);
        if (selected.length === 3) break;
      }
    }
  }
  return selected;
}

export default function MainLandingPage() {
  const [bookingModalItem, setBookingModalItem] = useState<BookingModalItem | null>(null);
  const [spotlightTab, setSpotlightTab] = useState<'all' | 'tours' | 'cars'>('all');
  const [allTours, setAllTours] = useState<TourPackage[]>(TOUR_PACKAGES);
  const [allCars, setAllCars] = useState<CarVehicle[]>(FLEET_VEHICLES);

  const loadToursAndFleet = useCallback(() => {
    fetchLiveTourPackages(true).then((tours) => {
      if (Array.isArray(tours) && tours.length > 0) {
        setAllTours(tours);
      }
    });

    fetchLiveFleetVehicles().then((cars) => {
      if (Array.isArray(cars) && cars.length > 0) {
        setAllCars(cars);
      }
    });
  }, []);

  useAutoRefresh(loadToursAndFleet, ['TOURS_UPDATED', 'FLEET_UPDATED'], 10000);

  return (
    <div className="min-h-screen bg-[#FCFAF6] text-[#493B34] flex flex-col font-sans select-none">
      {/* Top Navigation */}
      <Navbar vertical="home" />

      {/* 1. HERO SHOWCASE WITH COMPACT RESILIENT VIEWPORT FIT */}
      <EpicHeroShowcase packages={allTours} />

      {/* 2. SPIRITUAL JOURNEYS / TOUR PACKAGES SECTION */}
      <SpiritualJourneysSection tours={allTours} />

      {/* 3. PREMIUM SELF-DRIVE FLEET SECTION */}
      <SelfDriveFleetSection
        cars={allCars}
        onRentCar={(car) =>
          setBookingModalItem({
            type: 'car',
            id: car.id,
            title: car.name,
            subtitle: `${car.specs.passengers} Seater • ${car.specs.fuelType}`,
            image: car.image,
            price: car.pricePerDay,
            deposit: 500,
          })
        }
      />

      {/* 4. BUS FLEET & URBANIA HIGHLIGHT */}
      <section className="py-14 sm:py-16 bg-white border-b border-[#EDE2D0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-[#C65A2E] uppercase tracking-wider block mb-1">
              Executive Bus Fleet
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#493B34] tracking-tight">
              Force Urbania, Travellers &amp; Luxury Coaches
            </h2>
            <p className="text-sm text-[#756B63] mt-1 font-normal">
              Pune to anywhere in India — Corporate outings, family weddings, and pilgrimage yatras.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="p-6 rounded-2xl bg-[#FCFAF6] border border-[#EDE2D0] space-y-4 hover:border-[#E8B9A5] transition-all shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-[#C65A2E] text-white text-xs font-semibold shadow-2xs">
                  17 Seater
                </span>
                <span className="text-sm text-[#493B34] font-bold">₹28 / KM</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#493B34]">Force Urbania (Luxury AC)</h3>
              <p className="text-xs sm:text-sm text-[#756B63] leading-relaxed">
                Reclining leather seats, panoramic windows, ambient lighting, dual AC, and spacious luggage bay.
              </p>
              <div className="pt-2">
                <Link href="/bus-rentals" className="text-xs sm:text-sm font-semibold text-[#C65A2E] hover:underline inline-flex items-center gap-1">
                  <span>Calculate Trip Fare</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#FCFAF6] border border-[#EDE2D0] space-y-4 hover:border-[#E8B9A5] transition-all shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-[#C65A2E] text-white text-xs font-semibold shadow-2xs">
                  26 Seater
                </span>
                <span className="text-sm text-[#493B34] font-bold">₹32 / KM</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#493B34]">Force Traveller (Executive)</h3>
              <p className="text-xs sm:text-sm text-[#756B63] leading-relaxed">
                2x1 pushback seats, individual AC vents, charging points, and experienced highway driver.
              </p>
              <div className="pt-2">
                <Link href="/bus-rentals" className="text-xs sm:text-sm font-semibold text-[#C65A2E] hover:underline inline-flex items-center gap-1">
                  <span>Calculate Trip Fare</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#FCFAF6] border border-[#EDE2D0] space-y-4 hover:border-[#E8B9A5] transition-all shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-[#C65A2E] text-white text-xs font-semibold shadow-2xs">
                  32 - 45 Seater
                </span>
                <span className="text-sm text-[#493B34] font-bold">₹42 - ₹55 / KM</span>
              </div>
              <h3 className="font-serif text-lg font-bold text-[#493B34]">BharatBenz Luxury Coach</h3>
              <p className="text-xs sm:text-sm text-[#756B63] leading-relaxed">
                Air suspension, pneumatic pushback seats, surround audio system, and clean curtain interiors.
              </p>
              <div className="pt-2">
                <Link href="/bus-rentals" className="text-xs sm:text-sm font-semibold text-[#C65A2E] hover:underline inline-flex items-center gap-1">
                  <span>Calculate Trip Fare</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. WHY CHOOSE AARAMBHA & 24/7 SUPPORT */}
      <section className="py-14 sm:py-16 bg-[#FCFAF6] border-b border-[#EDE2D0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#C65A2E] uppercase tracking-wider block">
              Reliable &amp; Transparent
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#493B34] tracking-tight">
              Why Travelers Choose आरंभ
            </h2>
            <p className="text-sm text-[#756B63]">
              Clean vehicles, upfront pricing with no hidden charges, and round-the-clock dedicated customer assistance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="p-6 rounded-2xl bg-white border border-[#EDE2D0] space-y-3 hover:border-[#E8B9A5] transition-all shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#F8EFEA] text-[#C65A2E] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#493B34]">Verified AC Stays &amp; Fleet</h3>
              <p className="text-xs sm:text-sm text-[#756B63] leading-relaxed">
                Clean hotel rooms, pure satvik meals on tours, and fully sanitized vehicles with insurance cover.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#EDE2D0] space-y-3 hover:border-[#E8B9A5] transition-all shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#F8EFEA] text-[#C65A2E] flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#493B34]">Doorstep Delivery in Pune</h3>
              <p className="text-xs sm:text-sm text-[#756B63] leading-relaxed">
                Self-drive cars delivered right to your location, Pune Railway Station, or Pune International Airport.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#EDE2D0] space-y-3 hover:border-[#E8B9A5] transition-all shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#F8EFEA] text-[#C65A2E] flex items-center justify-center">
                <Check className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#493B34]">₹500 Deposit Reserve</h3>
              <p className="text-xs sm:text-sm text-[#756B63] leading-relaxed">
                Reserve your batch date or vehicle with a small advance deposit and pay the remainder on boarding.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#EDE2D0] space-y-3 hover:border-[#E8B9A5] transition-all shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#F8EFEA] text-[#C65A2E] flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-bold text-[#493B34]">24x7 Customer Support</h3>
              <p className="text-xs sm:text-sm text-[#756B63] leading-relaxed">
                Direct WhatsApp assistance and live tour coordinators available throughout your journey.
              </p>
            </div>

          </div>

          {/* Enterprise Support Banner */}
          <div className="rounded-2xl bg-[#493B34] p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-[#EDE2D0]/20 shadow-lg">
            <div className="space-y-2 text-center md:text-left max-w-xl">
              <span className="text-xs font-semibold text-[#E8B9A5] uppercase tracking-wider block">
                Direct Booking Helpline
              </span>
              <h3 className="font-serif text-2xl sm:text-[28px] font-bold text-white leading-tight">
                Have custom itinerary or corporate bus rental requirements?
              </h3>
              <p className="text-xs sm:text-sm text-[#EDE2D0]/80">
                Speak directly with our reservation team for instant quotes and group discounts.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto shrink-0">
              <a
                href="https://wa.me/919067617451?text=Hello%20Aarambha%20Travels,%20I%20want%20to%20inquire%20about%20a%20booking"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 h-11 rounded-xl bg-[#C65A2E] hover:bg-[#B24E25] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={`tel:${SHARED_TOUR_CONTACT.phone1 || '+919067617451'}`}
                className="w-full sm:w-auto px-6 h-11 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 border border-white/20 transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>+91 90676 17451</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 5. FOOTER */}
      <Footer />

      {/* Dynamic Booking Modal Triggered from Top Picks */}
      {bookingModalItem && (
        <BookingModal
          item={bookingModalItem}
          isOpen={!!bookingModalItem}
          onClose={() => setBookingModalItem(null)}
        />
      )}
    </div>
  );
}
