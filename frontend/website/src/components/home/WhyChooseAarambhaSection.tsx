'use client';

import React from 'react';
import {
  ShieldCheck,
  MapPin,
  Check,
  Headset,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SHARED_TOUR_CONTACT } from '@/constants/toursData';

interface WhyChooseAarambhaSectionProps {
  contactPhone?: string;
  whatsappNumber?: string;
}

export default function WhyChooseAarambhaSection({
  contactPhone = SHARED_TOUR_CONTACT.phone1 || '9067617451',
  whatsappNumber = '919067617451',
}: WhyChooseAarambhaSectionProps) {
  const BENEFIT_ITEMS = [
    {
      id: 'verified-stays',
      icon: ShieldCheck,
      title: 'Verified AC Stays & Fleet',
      description:
        'Clean, well-maintained rooms, pure service meals on tours, and fully sanitized vehicles with insurance cover.',
    },
    {
      id: 'doorstep-delivery',
      icon: MapPin,
      title: 'Doorstep Delivery in Pune',
      description:
        'Self-drive cars delivered right to your location, Pune Railway Station, or Pune International Airport.',
    },
    {
      id: 'deposit-reserve',
      icon: Check,
      title: '₹3,000 Deposit Reserve',
      description:
        'Reserve your favorite auto or vehicle with a small advance deposit and pay the remainder on boarding.',
    },
    {
      id: 'customer-support',
      icon: Headset,
      title: '24x7 Customer Support',
      description:
        'Direct WhatsApp assistance and live tour coordinators available throughout your journey.',
    },
  ];

  return (
    <section className="relative py-16 sm:py-20 bg-[#FAF7F2] border-b border-[#EDE2D0] overflow-hidden select-none font-sans">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        
        {/* ─── 1. HEADING AREA ─── */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          {/* Centered Small Category Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCE8DA] border border-[#F5D5BF] text-[11px] font-bold text-[#D95620] shadow-2xs">
            <span>★</span>
            <span className="tracking-wider uppercase">Reliable &amp; Transparent</span>
          </div>

          {/* Main Headline */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1F1916] tracking-tight leading-tight">
            Why Travelers Choose <span className="text-[#D95620]">आरंभ</span>
          </h2>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-[#756B63] max-w-xl mx-auto leading-relaxed">
            Clean vehicles, upfront pricing with no hidden charges, and round-the-clock dedicated customer assistance.
          </p>
        </div>

        {/* ─── 2. FOUR BENEFIT CARDS ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {BENEFIT_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="p-6 rounded-2xl bg-white border border-[#EDE2D0] hover:border-[#E8B9A5] shadow-2xs hover:shadow-lg transition-all duration-300 space-y-3.5 flex flex-col justify-start group"
              >
                {/* Circular Soft-Peach Icon Background */}
                <div className="w-12 h-12 rounded-full bg-[#FCE8DA] text-[#D95620] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                  <Icon className="w-6 h-6 stroke-[2.2]" />
                </div>

                {/* Heading */}
                <h3 className="font-serif text-base sm:text-[17px] font-bold text-[#1F1916] leading-snug group-hover:text-[#D95620] transition-colors">
                  {item.title}
                </h3>

                {/* Supporting Description */}
                <p className="text-xs text-[#756B63] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* ─── 3. DIRECT BOOKING HELPLINE CTA BANNER ─── */}
        <div className="rounded-2xl lg:rounded-3xl bg-[#3E2C24] text-white border border-white/10 shadow-xl overflow-hidden relative">
          
          {/* Right Side Highway Sunset Photography */}
          <div className="absolute right-0 top-0 bottom-0 w-full sm:w-[55%] lg:w-[48%] overflow-hidden pointer-events-none">
            <img
              src="/images/helpline_highway_banner.jpg"
              alt="Scenic Road Highway at Sunset"
              className="w-full h-full object-cover object-center opacity-85"
            />
            {/* Smooth Gradient Overlay fading to Deep Warm Brown */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#3E2C24] via-[#3E2C24]/80 to-transparent sm:via-[#3E2C24]/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3E2C24] via-transparent to-transparent sm:hidden" />
          </div>

          {/* Banner Content Container */}
          <div className="relative z-10 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8 max-w-4xl lg:max-w-none">
            
            {/* Left Headline & Label */}
            <div className="space-y-2 max-w-xl">
              <span className="text-[11px] sm:text-xs font-bold text-[#FCE8DA] uppercase tracking-wider block">
                Direct Booking Helpline
              </span>
              <h3 className="font-serif text-xl sm:text-2xl lg:text-[26px] font-bold text-white leading-snug">
                Have custom itinerary or corporate bus rental requirements?
              </h3>
            </div>

            {/* Right Buttons: WhatsApp Us & Phone Call */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto shrink-0">
              <a
                href={`https://wa.me/${whatsappNumber}?text=Hello%20Aarambha%20Travels,%20I%20want%20to%20inquire%20about%20a%20booking`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#D95620] hover:bg-[#B94514] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={`tel:${contactPhone.startsWith('+') ? contactPhone : `+91${contactPhone}`}`}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-black/35 hover:bg-black/55 text-white border border-white/20 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer backdrop-blur-xs"
              >
                <Phone className="w-4 h-4 text-[#FCE8DA]" />
                <span>+91 90676 17451</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
