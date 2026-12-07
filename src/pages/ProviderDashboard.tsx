import React from 'react';
import { Calendar, Clock, MapPin, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { useBorrowedTime } from '../context/BorrowedTimeContext';
import { formatFriendlyDate, formatINR } from '../data/bengaluruDemoData';

interface ProviderDashboardProps {
  onListNewSlot: () => void;
}

export const ProviderDashboard: React.FC<ProviderDashboardProps> = ({ onListNewSlot }) => {
  const {
    currentUser,
    availableSlots,
    bookings,
    confirmedBookings,
    totalRevenue,
    removeSlot,
    resetDemoData,
  } = useBorrowedTime();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-[#5E545A] mb-1">
            Provider Demo Workspace · {currentUser?.businessName || 'Aura Botanical Studio'}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#49243E]">
            Provider Dashboard
          </h1>
          <p className="text-sm text-[#5E545A] mt-1">
            Track confirmed bookings, revenue generated, and manage your published appointment
            slots.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#E4DDD1] bg-white text-[#5E545A] text-xs font-semibold hover:bg-[#F6F1E8] hover:text-[#49243E] transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Demo Data
          </button>
          <button
            type="button"
            onClick={onListNewSlot}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#49243E] text-white text-sm font-semibold hover:bg-[#3A1C31] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            List a Slot
          </button>
        </div>
      </div>

      {/* Three Summary Cards */}
      <section aria-label="Provider summary metrics" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-[#E4DDD1] rounded-2xl p-6 shadow-xs">
          <div className="text-xs font-medium text-[#5E545A]">Available Slots</div>
          <div className="font-mono text-3xl font-bold text-[#49243E] mt-2 tabular-nums">
            {availableSlots.length}
          </div>
          <div className="text-xs text-[#5E545A] mt-1">Open on Explore Appointments</div>
        </div>

        <div className="bg-white border border-[#E4DDD1] rounded-2xl p-6 shadow-xs">
          <div className="text-xs font-medium text-[#5E545A]">Total Bookings</div>
          <div className="font-mono text-3xl font-bold text-[#49243E] mt-2 tabular-nums">
            {confirmedBookings.length}
          </div>
          <div className="text-xs text-[#5E545A] mt-1">Confirmed bookings only</div>
        </div>

        <div className="bg-[#B9CDA6] border border-[#A5BC90] rounded-2xl p-6 shadow-xs">
          <div className="text-xs font-semibold text-[#49243E]">Revenue Generated</div>
          <div className="font-mono text-3xl font-bold text-[#49243E] mt-2 tabular-nums">
            {formatINR(totalRevenue)}
          </div>
          <div className="text-xs text-[#302A2E] mt-1">From confirmed bookings</div>
        </div>
      </section>

      {/* Two Simple Management Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Booked Slots */}
        <section className="bg-white border border-[#E4DDD1] rounded-2xl overflow-hidden shadow-xs">
          <div className="px-6 py-4 border-b border-[#E4DDD1] flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-[#49243E]">
              Booked Slots
            </h2>
            <span className="text-xs font-mono font-semibold text-[#49243E] tabular-nums">
              {confirmedBookings.length} confirmed
            </span>
          </div>

          {bookings.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#5E545A]">
              No bookings yet. When a customer books an appointment, it appears here immediately.
            </div>
          ) : (
            <ul className="divide-y divide-[#F6F1E8]">
              {bookings.map((booking) => {
                const isCancelled = booking.status === 'cancelled';

                return (
                  <li
                    key={booking.bookingId}
                    className={`p-5 space-y-2 ${isCancelled ? 'bg-[#F6F1E8]/50' : ''}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-mono font-semibold text-[#49243E] tabular-nums">
                            {booking.bookingCode}
                          </span>
                          {!isCancelled && booking.isRebooked && (
                            <span className="px-2 py-0.5 rounded-md bg-[#B9CDA6] text-[#49243E] text-[11px] font-semibold">
                              Rebooked
                            </span>
                          )}
                        </div>
                        <div
                          className={`font-display text-base font-semibold ${
                            isCancelled ? 'text-[#5E545A] line-through' : 'text-[#302A2E]'
                          }`}
                        >
                          {booking.serviceName}
                        </div>
                        <div className="text-xs text-[#5E545A] font-medium">
                          {booking.businessName}
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div
                          className={`font-mono text-base font-bold tabular-nums ${
                            isCancelled ? 'text-[#5E545A] line-through' : 'text-[#49243E]'
                          }`}
                        >
                          {formatINR(booking.paidPrice)}
                        </div>
                        <div
                          className={`text-xs font-semibold ${
                            isCancelled ? 'text-red-700' : 'text-[#49243E]'
                          }`}
                        >
                          {isCancelled ? 'Cancelled' : 'Confirmed'}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5E545A]">
                      <span>Customer: {booking.customerName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#49243E]" />
                        {formatFriendlyDate(booking.dateStr)}
                      </span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="w-3.5 h-3.5 text-[#49243E]" />
                        {booking.timeStr}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Published Available Slots */}
        <section className="bg-white border border-[#E4DDD1] rounded-2xl overflow-hidden shadow-xs">
          <div className="px-6 py-4 border-b border-[#E4DDD1] flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-[#49243E]">
              Published Available Slots
            </h2>
            <span className="text-xs font-mono font-semibold text-[#5E545A] tabular-nums">
              {availableSlots.length} open
            </span>
          </div>

          {availableSlots.length === 0 ? (
            <div className="p-8 text-center space-y-3">
              <p className="text-sm text-[#5E545A]">No available slots published right now.</p>
              <button
                type="button"
                onClick={onListNewSlot}
                className="px-4 py-2 rounded-xl bg-[#49243E] text-white text-xs font-semibold hover:bg-[#3A1C31] transition-colors cursor-pointer"
              >
                Publish Your First Slot
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#F6F1E8]">
              {availableSlots.map((slot) => (
                <li key={slot.slotId} className="p-5 flex items-start justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="text-xs text-[#5E545A]">{slot.businessName}</div>
                    <div className="font-display text-base font-semibold text-[#302A2E] truncate">
                      {slot.serviceName}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5E545A]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#49243E]" />
                        {formatFriendlyDate(slot.dateStr)}
                      </span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Clock className="w-3.5 h-3.5 text-[#49243E]" />
                        {slot.timeStr}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#49243E]" />
                        {slot.location}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2 pt-0.5">
                      <span className="font-mono text-sm font-bold text-[#49243E] tabular-nums">
                        {formatINR(slot.discountedPrice)}
                      </span>
                      {slot.originalPrice > slot.discountedPrice && (
                        <span className="font-mono text-xs text-[#5E545A] line-through tabular-nums">
                          {formatINR(slot.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeSlot(slot.slotId)}
                    aria-label={`Remove ${slot.serviceName}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD1] text-xs font-medium text-[#5E545A] hover:border-[#D9A9B8] hover:bg-[#D9A9B8]/25 hover:text-[#49243E] transition-colors shrink-0 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};
