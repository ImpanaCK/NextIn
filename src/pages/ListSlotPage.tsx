import React, { useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { useBorrowedTime } from '../context/BorrowedTimeContext';
import {
  BENGALURU_LOCATIONS,
  formatDateYmd,
  formatINR,
  getDiscountPercent,
} from '../data/bengaluruDemoData';

interface ListSlotPageProps {
  onPublished: () => void;
}

export const ListSlotPage: React.FC<ListSlotPageProps> = ({ onPublished }) => {
  const { currentUser, publishSlot } = useBorrowedTime();

  const [serviceName, setServiceName] = useState('');
  const [businessName, setBusinessName] = useState(
    currentUser?.businessName
      ? `${currentUser.businessName} (Demo)`
      : 'Aura Botanical Studio (Demo)'
  );
  const [location, setLocation] = useState(BENGALURU_LOCATIONS[0]);
  const [dateStr, setDateStr] = useState(formatDateYmd(new Date()));
  const [timeStr, setTimeStr] = useState('17:30');
  const [originalPrice, setOriginalPrice] = useState('900');
  const [discountedPrice, setDiscountedPrice] = useState('650');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const origNum = Number(originalPrice) || 0;
  const discNum = Number(discountedPrice) || 0;
  const savings = Math.max(0, origNum - discNum);
  const discountPercent = getDiscountPercent(origNum, discNum);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const result = publishSlot({
      serviceName,
      businessName,
      location,
      dateStr,
      timeStr,
      originalPrice: origNum,
      discountedPrice: discNum,
    });

    if (!result.ok) {
      setErrorMsg(result.error);
      return;
    }

    onPublished();
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div>
        <div className="text-xs font-semibold text-[#5E545A] mb-1">
          Provider Workspace · Publish Available Slot
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#49243E]">
          List a Slot
        </h1>
        <p className="text-sm text-[#5E545A] mt-1">
          Publish an unused or cancelled appointment slot. It appears immediately in Explore
          Appointments for Bengaluru customers.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-[#E4DDD1] rounded-2xl p-6 sm:p-8 shadow-xs space-y-5"
      >
        {/* Service Name & Business Name */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="slot-service" className="block text-sm font-medium text-[#302A2E]">
              Service Name
            </label>
            <input
              id="slot-service"
              type="text"
              required
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              placeholder="e.g., Express Haircut & Blowdry"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD1] bg-white text-sm text-[#302A2E] placeholder:text-[#5E545A]/65 focus:outline-none focus:border-[#49243E] focus:ring-2 focus:ring-[#49243E]/15"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="slot-business" className="block text-sm font-medium text-[#302A2E]">
              Business Name
            </label>
            <input
              id="slot-business"
              type="text"
              required
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              placeholder="e.g., Aura Botanical Studio (Demo)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD1] bg-white text-sm text-[#302A2E] placeholder:text-[#5E545A]/65 focus:outline-none focus:border-[#49243E] focus:ring-2 focus:ring-[#49243E]/15"
            />
          </div>
        </div>

        {/* Location */}
        <div className="space-y-1.5">
          <label htmlFor="slot-location" className="block text-sm font-medium text-[#302A2E]">
            Location
          </label>
          <select
            id="slot-location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD1] bg-white text-sm text-[#302A2E] focus:outline-none focus:border-[#49243E] focus:ring-2 focus:ring-[#49243E]/15"
          >
            {BENGALURU_LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Appointment Date & Time */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="slot-date" className="block text-sm font-medium text-[#302A2E]">
              Appointment Date
            </label>
            <input
              id="slot-date"
              type="date"
              required
              value={dateStr}
              onChange={(e) => setDateStr(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD1] bg-white text-sm text-[#302A2E] tabular-nums focus:outline-none focus:border-[#49243E] focus:ring-2 focus:ring-[#49243E]/15"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="slot-time" className="block text-sm font-medium text-[#302A2E]">
              Appointment Time
            </label>
            <input
              id="slot-time"
              type="time"
              required
              value={timeStr}
              onChange={(e) => setTimeStr(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD1] bg-white text-sm text-[#302A2E] tabular-nums focus:outline-none focus:border-[#49243E] focus:ring-2 focus:ring-[#49243E]/15"
            />
          </div>
        </div>

        {/* Original & Discounted Price */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="slot-orig-price" className="block text-sm font-medium text-[#302A2E]">
              Original Price (₹)
            </label>
            <input
              id="slot-orig-price"
              type="number"
              min="50"
              step="10"
              required
              value={originalPrice}
              onChange={(e) => setOriginalPrice(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD1] bg-white font-mono text-sm text-[#302A2E] tabular-nums focus:outline-none focus:border-[#49243E] focus:ring-2 focus:ring-[#49243E]/15"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="slot-disc-price" className="block text-sm font-medium text-[#302A2E]">
              Discounted Price (₹)
            </label>
            <input
              id="slot-disc-price"
              type="number"
              min="50"
              step="10"
              required
              value={discountedPrice}
              onChange={(e) => setDiscountedPrice(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD1] bg-white font-mono text-sm text-[#302A2E] tabular-nums focus:outline-none focus:border-[#49243E] focus:ring-2 focus:ring-[#49243E]/15"
            />
          </div>
        </div>

        {/* Live Discount Preview */}
        {origNum > 0 && discNum > 0 && discNum <= origNum && (
          <div className="rounded-xl bg-[#B9CDA6]/30 border border-[#B9CDA6] px-4 py-3 flex items-center justify-between text-xs sm:text-sm">
            <span className="text-[#302A2E]">Customer Price Preview</span>
            <span className="font-mono font-semibold text-[#49243E] tabular-nums">
              {formatINR(discNum)}{' '}
              {savings > 0 && `(Save ${formatINR(savings)} · ${discountPercent}% off)`}
            </span>
          </div>
        )}

        {errorMsg && (
          <div className="rounded-xl bg-[#D9A9B8]/30 border border-[#D9A9B8] px-4 py-3 text-xs font-medium text-[#49243E]">
            {errorMsg}
          </div>
        )}

        <div className="pt-2">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#49243E] text-white text-sm font-semibold hover:bg-[#3A1C31] transition-colors cursor-pointer"
          >
            <CalendarPlus className="w-4 h-4" />
            Publish Appointment
          </button>
        </div>
      </form>
    </div>
  );
};
