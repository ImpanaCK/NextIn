import React, { useState } from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import {
  CATEGORY_IMAGES,
  formatFriendlyDate,
  formatINR,
  getDiscountPercent,
} from '../data/bengaluruDemoData';
import { AppointmentSlot } from '../types/borrowedTime';

interface SlotCardProps {
  slot: AppointmentSlot;
  onBookNow: (slot: AppointmentSlot) => void;
}

export const SlotCard: React.FC<SlotCardProps> = ({ slot, onBookNow }) => {
  const [imgError, setImgError] = useState(false);
  const discountPercent = getDiscountPercent(slot.originalPrice, slot.discountedPrice);
  const savings = Math.max(0, slot.originalPrice - slot.discountedPrice);
  const imageSrc = CATEGORY_IMAGES[slot.category];

  return (
    <article className="bg-white border border-[#E4DDD1] rounded-2xl overflow-hidden shadow-xs hover:shadow-md hover:border-[#B9CDA6] transition-all duration-200 flex flex-col">
      {/* Category Visual Header */}
      <div className="relative h-36 bg-gradient-to-br from-[#F6F1E8] via-[#B9CDA6]/35 to-[#D9A9B8]/25 overflow-hidden shrink-0">
        {!imgError && imageSrc ? (
          <img
            src={imageSrc}
            alt={`${slot.serviceName} at ${slot.businessName}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-sm font-medium text-[#49243E]">
            {slot.category}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#302A2E]/65 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs font-medium text-white">
          <span>{slot.category}</span>
          <div className="flex items-center gap-1.5">
            {slot.releasedAtIso && (
              <span className="px-2 py-0.5 rounded-md bg-[#B9CDA6] text-[#49243E] font-semibold whitespace-nowrap">
                Available Again
              </span>
            )}
            {discountPercent > 0 && (
              <span className="px-2 py-0.5 rounded-md bg-[#D9A9B8] text-[#49243E] font-mono font-semibold tabular-nums whitespace-nowrap">
                {discountPercent}% off
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-4">
        <div className="space-y-3">
          <div>
            <div className="text-xs font-medium text-[#5E545A] mb-1">
              {slot.businessName}
            </div>
            <h3 className="font-display text-lg font-semibold text-[#49243E] leading-snug">
              {slot.serviceName}
            </h3>
          </div>

          <div className="space-y-1.5 text-sm text-[#5E545A]">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#49243E] shrink-0" />
              <span>{formatFriendlyDate(slot.dateStr)}</span>
              <span aria-hidden="true" className="text-[#CFC6B8]">
                ·
              </span>
              <Clock className="w-4 h-4 text-[#49243E] shrink-0" />
              <span className="tabular-nums font-medium text-[#302A2E]">{slot.timeStr}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#49243E] shrink-0" />
              <span className="truncate">{slot.location}</span>
            </div>
          </div>
        </div>

        {/* Pricing + CTA */}
        <div className="pt-4 border-t border-[#F6F1E8] flex items-center justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-xl font-bold text-[#49243E] tabular-nums">
                {formatINR(slot.discountedPrice)}
              </span>
              {slot.originalPrice > slot.discountedPrice && (
                <span className="font-mono text-sm text-[#5E545A] line-through tabular-nums">
                  {formatINR(slot.originalPrice)}
                </span>
              )}
            </div>
            {savings > 0 && (
              <div className="text-xs font-medium text-[#49243E] tabular-nums">
                Save {formatINR(savings)}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onBookNow(slot)}
            className="px-4 py-2.5 rounded-xl bg-[#49243E] text-white text-sm font-semibold hover:bg-[#3A1C31] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Now
          </button>
        </div>
      </div>
    </article>
  );
};
