'use client';

import React, { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import EpicHeroShowcase from '@/components/home/EpicHeroShowcase';
import SpiritualJourneysSection from '@/components/home/SpiritualJourneysSection';
import SelfDriveFleetSection from '@/components/home/SelfDriveFleetSection';
import ExecutiveBusFleetSection from '@/components/home/ExecutiveBusFleetSection';
import WhyChooseAarambhaSection from '@/components/home/WhyChooseAarambhaSection';
import type { BookingModalItem } from '@/components/booking/BookingModal';
import { FLEET_VEHICLES, CarVehicle } from '@/constants/carsData';
import { TOUR_PACKAGES, TourPackage, SHARED_TOUR_CONTACT } from '@/constants/toursData';
import { fetchLiveTourPackages } from '@/services/tours.service';
import { fetchLiveFleetVehicles } from '@/services/fleet.service';
import { useAutoRefresh } from '@/hooks/useRealtimeSync';

const BookingModal = dynamic(() => import('@/components/booking/BookingModal'), {
  ssr: false,
});

export default function MainLandingPage() {
  const [bookingModalItem, setBookingModalItem] = useState<BookingModalItem | null>(null);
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

      {/* 4. EXECUTIVE BUS FLEET SECTION */}
      <ExecutiveBusFleetSection />

      {/* 5. WHY TRAVELERS CHOOSE AARAMBHA & DIRECT BOOKING HELPLINE */}
      <WhyChooseAarambhaSection
        contactPhone={SHARED_TOUR_CONTACT.phone1 || '9067617451'}
        whatsappNumber={SHARED_TOUR_CONTACT.whatsappNumber || '919067617451'}
      />

      {/* 6. FOOTER */}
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
