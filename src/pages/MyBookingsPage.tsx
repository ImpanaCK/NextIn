import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, XCircle } from 'lucide-react';
import { useBorrowedTime } from '../context/BorrowedTimeContext';
import {
  formatFriendlyDate,
  formatINR,
  formatTimestampFriendly,
} from '../data/bengaluruDemoData';

interface MyBookingsPageProps {
  onExplore: () => void;
}

export const MyBookingsPage: React.FC<MyBookingsPageProps> = ({ onExplore }) => {
  const { currentUser, customerBookings, cancelBooking } = useBorrowedTime();
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);

  const confirmedCustomerBookings = customerBookings.filter((b) => b.status === 'confirmed');
  const totalSaved = confirmedCustomerBookings.reduce((sum, b) => sum + b.savings, 0);

  const handleConfirmCancel = (bookingId: string) => {
    cancelBooking(bookingId);
    setConfirmCancelId(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-[#5E545A] mb-1">
            Customer Account · {currentUser?.fullName}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#49243E]">
            My Bookings
          </h1>
          <p className="text-sm text-[#5E545A] mt-1">
            View your confirmed appointments or cancel a slot to make it available again for another
            customer.
          </p>
        </div>

        {confirmedCustomerBookings.length > 0 && (
          <div className="rounded-xl bg-[#D9A9B8]/30 border border-[#D9A9B8] px-4 py-2.5 text-left sm:text-right">
            <div className="text-xs text-[#49243E]">Total Saved</div>
            <div className="font-mono text-xl font-bold text-[#49243E] tabular-nums">
              {formatINR(totalSaved)}
            </div>
          </div>
        )}
      </div>

      {/* Bookings List */}
      {customerBookings.length === 0 ? (
        <div className="bg-white border border-[#E4DDD1] rounded-2xl p-10 text-center space-y-4 shadow-xs">
          <h2 className="font-display text-lg font-semibold text-[#49243E]">
            No bookings yet
          </h2>
          <p className="text-sm text-[#5E545A] max-w-md mx-auto">
            Explore discounted cancelled appointments in Bengaluru and book a slot to see your
            confirmation details here.
          </p>
          <button
            type="button"
            onClick={onExplore}
            className="px-5 py-2.5 rounded-xl bg-[#49243E] text-white text-sm font-semibold hover:bg-[#3A1C31] transition-colors cursor-pointer"
          >
            Explore Appointments
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {customerBookings.map((booking) => {
            const isCancelled = booking.status === 'cancelled';
            const isConfirming = confirmCancelId === booking.bookingId;

            return (
              <article
                key={booking.bookingId}
                className={`bg-white border rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-5 ${
                  isCancelled ? 'border-red-200/80 bg-white/85' : 'border-[#E4DDD1]'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E545A]">
                    {isCancelled ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                        <XCircle className="w-3.5 h-3.5" />
                        Cancelled
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#49243E]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#49243E]" />
                        Confirmed
                      </span>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="font-mono font-semibold text-[#49243E] tabular-nums">
                      {booking.bookingCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{booking.category}</span>
                  </div>

                  <div>
                    <h2
                      className={`font-display text-lg font-semibold ${
                        isCancelled ? 'text-[#5E545A] line-through' : 'text-[#49243E]'
                      }`}
                    >
                      {booking.serviceName}
                    </h2>
                    <div className="text-sm text-[#302A2E] font-medium">
                      {booking.businessName}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[#5E545A]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#49243E]" />
                      {formatFriendlyDate(booking.dateStr)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Clock className="w-4 h-4 text-[#49243E]" />
                      {booking.timeStr}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-[#49243E]" />
                      {booking.location}
                    </span>
                  </div>

                  {isCancelled && booking.cancelledAtIso && (
                    <div className="text-xs text-red-700">
                      Cancelled {formatTimestampFriendly(booking.cancelledAtIso)} · Slot returned
                      to Explore Appointments.
                    </div>
                  )}
                </div>

                <div className="sm:text-right border-t sm:border-t-0 pt-4 sm:pt-0 border-[#F6F1E8] shrink-0 space-y-2.5">
                  <div className="space-y-1">
                    <div className="flex sm:justify-end items-baseline gap-2">
                      <span
                        className={`font-mono text-xl font-bold tabular-nums ${
                          isCancelled ? 'text-[#5E545A] line-through' : 'text-[#49243E]'
                        }`}
                      >
                        {formatINR(booking.paidPrice)}
                      </span>
                      {!isCancelled && booking.originalPrice > booking.paidPrice && (
                        <span className="font-mono text-xs text-[#5E545A] line-through tabular-nums">
                          {formatINR(booking.originalPrice)}
                        </span>
                      )}
                    </div>
                    {!isCancelled && booking.savings > 0 && (
                      <div className="inline-block px-2 py-0.5 rounded bg-[#D9A9B8]/35 text-xs font-medium text-[#49243E] tabular-nums">
                        Saved {formatINR(booking.savings)}
                      </div>
                    )}
                    <div className="text-xs text-[#5E545A]">
                      {isCancelled ? 'Booking cancelled' : `Paid via ${booking.paymentMethod}`}
                    </div>
                  </div>

                  {/* Cancel Booking Action */}
                  {!isCancelled && (
                    <div className="flex sm:justify-end items-center gap-2 pt-1">
                      {isConfirming ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleConfirmCancel(booking.bookingId)}
                            className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Confirm Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmCancelId(null)}
                            className="px-3 py-1.5 rounded-lg border border-[#E4DDD1] text-xs font-medium text-[#5E545A] hover:bg-[#F6F1E8] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Keep
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmCancelId(booking.bookingId)}
                          className="px-3 py-1.5 rounded-lg border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-50 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
