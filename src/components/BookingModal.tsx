import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, CreditCard, MapPin, User, X } from 'lucide-react';
import { useBorrowedTime } from '../context/BorrowedTimeContext';
import { formatFriendlyDate, formatINR, getDiscountPercent } from '../data/bengaluruDemoData';
import { AppointmentSlot, BookingRecord, PaymentMethod } from '../types/borrowedTime';

interface BookingModalProps {
  slot: AppointmentSlot | null;
  onClose: () => void;
  onViewMyBookings: () => void;
}

const PAYMENT_OPTIONS: PaymentMethod[] = ['UPI (Demo)', 'PhonePe (Demo)', 'Card (Demo)'];

export const BookingModal: React.FC<BookingModalProps> = ({
  slot,
  onClose,
  onViewMyBookings,
}) => {
  const { currentUser, loginAsCustomer, bookSlot } = useBorrowedTime();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI (Demo)');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setConfirmedBooking(null);
    setErrorMsg(null);
    setPaymentMethod('UPI (Demo)');
  }, [slot?.slotId]);

  if (!slot) return null;

  const savings = Math.max(0, slot.originalPrice - slot.discountedPrice);
  const discountPercent = getDiscountPercent(slot.originalPrice, slot.discountedPrice);

  const handleConfirm = () => {
    setErrorMsg(null);
    const result = bookSlot(slot.slotId, paymentMethod);
    if (result.ok) {
      setConfirmedBooking(result.booking);
    } else {
      setErrorMsg(result.error);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#302A2E]/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border border-[#E4DDD1] rounded-2xl shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {confirmedBooking ? (
          /* Booking Confirmation State */
          <div className="p-6 sm:p-7 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#B9CDA6] text-[#49243E] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h2
                    id="booking-modal-title"
                    className="font-display text-xl font-bold text-[#49243E]"
                  >
                    Booking Confirmed
                  </h2>
                  <p className="text-sm text-[#5E545A]">
                    Your slot has been reserved and removed from public listings.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking confirmation"
                className="p-1.5 rounded-lg text-[#5E545A] hover:bg-[#F6F1E8] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl bg-[#B9CDA6]/35 border border-[#B9CDA6] p-4 flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-[#302A2E]">Unique Booking ID</div>
                <div className="font-mono text-xl font-bold text-[#49243E] tracking-wide mt-0.5 tabular-nums">
                  {confirmedBooking.bookingCode}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs font-medium text-[#302A2E]">Paid (Simulated)</div>
                <div className="font-mono text-lg font-bold text-[#49243E] tabular-nums">
                  {formatINR(confirmedBooking.paidPrice)}
                </div>
              </div>
            </div>

            <div className="space-y-2.5 text-sm border-t border-b border-[#E4DDD1] py-4">
              <div className="flex justify-between gap-4">
                <span className="text-[#5E545A]">Service</span>
                <span className="font-semibold text-[#302A2E] text-right">
                  {confirmedBooking.serviceName}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#5E545A]">Business</span>
                <span className="font-medium text-[#302A2E] text-right">
                  {confirmedBooking.businessName}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#5E545A]">Date &amp; Time</span>
                <span className="font-medium text-[#302A2E] tabular-nums text-right">
                  {formatFriendlyDate(confirmedBooking.dateStr)} · {confirmedBooking.timeStr}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#5E545A]">Location</span>
                <span className="font-medium text-[#302A2E] text-right">
                  {confirmedBooking.location}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#5E545A]">Payment Method</span>
                <span className="font-medium text-[#49243E] text-right">
                  {confirmedBooking.paymentMethod}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewMyBookings();
                }}
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#49243E] text-white text-sm font-semibold hover:bg-[#3A1C31] transition-colors cursor-pointer"
              >
                View My Bookings
              </button>
              <button
                type="button"
                onClick={onClose}
                className="py-2.5 px-5 rounded-xl border border-[#E4DDD1] text-[#302A2E] text-sm font-semibold hover:bg-[#F6F1E8] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Booking Review & Simulated Payment State */
          <div>
            <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-[#E4DDD1]">
              <div>
                <div className="text-xs font-medium text-[#5E545A] mb-0.5">
                  {slot.category} · {slot.businessName}
                </div>
                <h2
                  id="booking-modal-title"
                  className="font-display text-xl font-bold text-[#49243E]"
                >
                  Confirm Appointment
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking dialog"
                className="p-1.5 rounded-lg text-[#5E545A] hover:bg-[#F6F1E8] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Appointment Summary */}
              <div className="rounded-xl bg-[#F6F1E8] border border-[#E4DDD1] p-4 space-y-2.5">
                <div className="font-display text-base font-semibold text-[#49243E]">
                  {slot.serviceName}
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-[#5E545A]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#49243E]" />
                    {formatFriendlyDate(slot.dateStr)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Clock className="w-4 h-4 text-[#49243E]" />
                    {slot.timeStr}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#49243E]" />
                    {slot.location}
                  </span>
                </div>
              </div>

              {/* Price Comparison */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#5E545A]">
                  <span>Original Price</span>
                  <span className="font-mono line-through tabular-nums">
                    {formatINR(slot.originalPrice)}
                  </span>
                </div>
                {savings > 0 && (
                  <div className="flex justify-between items-center text-[#49243E] font-medium">
                    <span className="inline-flex items-center gap-2">
                      <span>NextIn Discount</span>
                      <span className="px-1.5 py-0.5 rounded bg-[#D9A9B8]/45 text-xs font-mono font-semibold text-[#49243E]">
                        {discountPercent}% off
                      </span>
                    </span>
                    <span className="font-mono tabular-nums">− {formatINR(savings)}</span>
                  </div>
                )}
                <div className="flex justify-between items-baseline pt-2 border-t border-[#E4DDD1]">
                  <span className="font-semibold text-[#302A2E]">Total Payable</span>
                  <span className="font-mono text-xl font-bold text-[#49243E] tabular-nums">
                    {formatINR(slot.discountedPrice)}
                  </span>
                </div>
              </div>

              {/* Simulated Payment Selection */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5E545A]">
                  <CreditCard className="w-3.5 h-3.5 text-[#49243E]" />
                  <span>Simulated Payment Method (Demo Only)</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {PAYMENT_OPTIONS.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setPaymentMethod(option)}
                      className={`py-2 px-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                        paymentMethod === option
                          ? 'border-[#B9CDA6] bg-[#B9CDA6]/45 text-[#49243E]'
                          : 'border-[#E4DDD1] bg-white text-[#5E545A] hover:bg-[#F6F1E8]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {errorMsg && (
                <div className="rounded-xl bg-[#D9A9B8]/30 border border-[#D9A9B8] px-3.5 py-2.5 text-xs font-medium text-[#49243E]">
                  {errorMsg}
                </div>
              )}

              {/* Role Check & Action */}
              {!currentUser || currentUser.role !== 'customer' ? (
                <div className="rounded-xl bg-[#F6F1E8] border border-[#E4DDD1] p-4 space-y-3">
                  <p className="text-xs text-[#302A2E] leading-relaxed">
                    {currentUser?.role === 'provider'
                      ? 'You are currently signed in as a Provider. Switch to a Demo Customer account to complete a booking.'
                      : 'Sign in with a Demo Customer account to confirm your appointment.'}
                  </p>
                  <button
                    type="button"
                    onClick={loginAsCustomer}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#49243E] text-white text-sm font-semibold hover:bg-[#3A1C31] transition-colors cursor-pointer"
                  >
                    <User className="w-4 h-4" />
                    Log in as Demo Customer
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="py-2.5 px-4 rounded-xl border border-[#E4DDD1] text-sm font-semibold text-[#5E545A] hover:bg-[#F6F1E8] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirm}
                    className="flex-1 sm:flex-none py-2.5 px-6 rounded-xl bg-[#49243E] text-white text-sm font-semibold hover:bg-[#3A1C31] transition-colors cursor-pointer"
                  >
                    Confirm Booking · {formatINR(slot.discountedPrice)}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
