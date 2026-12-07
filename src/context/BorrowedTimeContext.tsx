import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createInitialDemoBookings,
  createInitialDemoSlots,
  DEMO_CUSTOMER_SECOND,
  DEMO_CUSTOMER_USER,
  DEMO_PROVIDER_USER,
  formatTime24To12,
} from '../data/bengaluruDemoData';
import {
  AppointmentSlot,
  BookingRecord,
  DemoUser,
  NewSlotInput,
  PaymentMethod,
  ServiceCategory,
} from '../types/borrowedTime';

const STORAGE_KEY = 'nextin_prototype_v1';

type ActiveUserKey = 'customer_ananya' | 'customer_rohan' | 'provider_kiran' | null;

interface PersistedPrototypeState {
  slots: AppointmentSlot[];
  bookings: BookingRecord[];
  activeUserKey: ActiveUserKey;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'error' | 'info';
}

interface BorrowedTimeContextValue {
  currentUser: DemoUser | null;
  slots: AppointmentSlot[];
  availableSlots: AppointmentSlot[];
  bookings: BookingRecord[];
  confirmedBookings: BookingRecord[];
  customerBookings: BookingRecord[];
  totalRevenue: number;
  toasts: ToastMessage[];
  loginAsCustomer: () => void;
  loginAsSecondCustomer: () => void;
  loginAsProvider: () => void;
  logout: () => void;
  resetDemoData: () => void;
  bookSlot: (
    slotId: string,
    paymentMethod: PaymentMethod
  ) => { ok: true; booking: BookingRecord } | { ok: false; error: string };
  cancelBooking: (bookingId: string) => { ok: true } | { ok: false; error: string };
  publishSlot: (
    input: NewSlotInput
  ) => { ok: true; slot: AppointmentSlot } | { ok: false; error: string };
  removeSlot: (slotId: string) => void;
  dismissToast: (id: string) => void;
}

function inferCategory(serviceName: string, businessName: string): ServiceCategory {
  const combined = `${serviceName} ${businessName}`.toLowerCase();
  if (/(fitness|trainer|gym|workout|pilates|yoga|strength|mobility|cardio)/.test(combined)) {
    return 'Fitness';
  }
  if (/(tutor|math|calculus|physics|chemistry|coaching|study|exam|gmat|cat|jee)/.test(combined)) {
    return 'Tutors';
  }
  if (/(consult|tax|gst|legal|strategy|advisory|finance|career|audit)/.test(combined)) {
    return 'Consultants';
  }
  return 'Salons';
}

function loadInitialState(): PersistedPrototypeState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedPrototypeState> & {
        activeRole?: 'customer' | 'provider' | null;
      };
      if (Array.isArray(parsed.slots) && Array.isArray(parsed.bookings)) {
        let activeUserKey: ActiveUserKey = parsed.activeUserKey ?? null;
        if (!activeUserKey && parsed.activeRole) {
          activeUserKey = parsed.activeRole === 'provider' ? 'provider_kiran' : 'customer_ananya';
        }
        return {
          slots: parsed.slots,
          bookings: parsed.bookings,
          activeUserKey,
        };
      }
    }
  } catch (err) {
    console.warn('Could not load saved BorrowedTime demo state; using fresh seed.', err);
  }
  return {
    slots: createInitialDemoSlots(),
    bookings: createInitialDemoBookings(),
    activeUserKey: null,
  };
}

function generateBookingCode(existingCodes: Set<string>): string {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const num = Math.floor(1000 + Math.random() * 9000);
    const code = `NI-BLR-${num}`;
    if (!existingCodes.has(code)) return code;
  }
  return `NI-BLR-${Date.now().toString().slice(-4)}`;
}

const BorrowedTimeContext = createContext<BorrowedTimeContextValue | null>(null);

export const BorrowedTimeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedPrototypeState>(() => loadInitialState());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn('Could not persist BorrowedTime demo state:', err);
    }
  }, [state]);

  const pushToast = useCallback(
    (title: string, description?: string, variant: ToastMessage['variant'] = 'info') => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, title, description, variant }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4000);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const currentUser: DemoUser | null = useMemo(() => {
    if (state.activeUserKey === 'customer_ananya') return DEMO_CUSTOMER_USER;
    if (state.activeUserKey === 'customer_rohan') return DEMO_CUSTOMER_SECOND;
    if (state.activeUserKey === 'provider_kiran') return DEMO_PROVIDER_USER;
    return null;
  }, [state.activeUserKey]);

  const loginAsCustomer = useCallback(() => {
    setState((prev) => ({ ...prev, activeUserKey: 'customer_ananya' }));
    pushToast('Logged in as Customer', 'Signed in as Ananya Rao (Demo Customer).', 'success');
  }, [pushToast]);

  const loginAsSecondCustomer = useCallback(() => {
    setState((prev) => ({ ...prev, activeUserKey: 'customer_rohan' }));
    pushToast('Logged in as Customer', 'Signed in as Rohan Mehta (Demo Customer).', 'success');
  }, [pushToast]);

  const loginAsProvider = useCallback(() => {
    setState((prev) => ({ ...prev, activeUserKey: 'provider_kiran' }));
    pushToast(
      'Logged in as Provider',
      'Signed in as Kiran Verma · Aura Botanical Studio (Demo).',
      'success'
    );
  }, [pushToast]);

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, activeUserKey: null }));
    pushToast('Logged out', 'You have been signed out of NextIn.', 'info');
  }, [pushToast]);

  const resetDemoData = useCallback(() => {
    setState((prev) => ({
      slots: createInitialDemoSlots(),
      bookings: createInitialDemoBookings(),
      activeUserKey: prev.activeUserKey,
    }));
    pushToast('Demo data reset', 'Sample Bengaluru appointments have been restored.', 'info');
  }, [pushToast]);

  const bookSlot = useCallback(
    (
      slotId: string,
      paymentMethod: PaymentMethod
    ): { ok: true; booking: BookingRecord } | { ok: false; error: string } => {
      if (!currentUser || currentUser.role !== 'customer') {
        return { ok: false, error: 'Please log in as a Customer to book an appointment.' };
      }

      const target = state.slots.find((s) => s.slotId === slotId);
      if (!target) {
        return { ok: false, error: 'This appointment slot is no longer available.' };
      }
      if (target.status !== 'available') {
        return {
          ok: false,
          error: 'This slot has already been booked. Duplicate bookings are not allowed.',
        };
      }

      if (state.bookings.some((b) => b.slotId === slotId && b.status === 'confirmed')) {
        return {
          ok: false,
          error: 'This slot already has an active confirmed booking.',
        };
      }

      const nowIso = new Date().toISOString();
      const bookingId = `bk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const existingCodes = new Set(state.bookings.map((b) => b.bookingCode));
      const bookingCode = generateBookingCode(existingCodes);
      const paidPrice = target.discountedPrice;
      const savings = Math.max(0, target.originalPrice - paidPrice);

      const wasPreviouslyCancelled =
        Boolean(target.releasedAtIso) ||
        state.bookings.some((b) => b.slotId === slotId && b.status === 'cancelled');

      const newBooking: BookingRecord = {
        bookingId,
        bookingCode,
        slotId: target.slotId,
        customerId: currentUser.userId,
        customerName: currentUser.fullName,
        serviceName: target.serviceName,
        businessName: target.businessName,
        category: target.category,
        location: target.location,
        dateStr: target.dateStr,
        timeStr: target.timeStr,
        originalPrice: target.originalPrice,
        paidPrice,
        savings,
        paymentMethod,
        status: 'confirmed',
        isRebooked: wasPreviouslyCancelled,
        createdAtIso: nowIso,
      };

      setState((prev) => {
        const slotCheck = prev.slots.find((s) => s.slotId === slotId);
        if (!slotCheck || slotCheck.status !== 'available') {
          return prev;
        }
        if (prev.bookings.some((b) => b.slotId === slotId && b.status === 'confirmed')) {
          return prev;
        }

        return {
          ...prev,
          slots: prev.slots.map((s) =>
            s.slotId === slotId
              ? {
                  ...s,
                  status: 'booked',
                  bookedByUserId: currentUser.userId,
                  bookingId,
                }
              : s
          ),
          bookings: [newBooking, ...prev.bookings],
        };
      });

      pushToast(
        `Booking Confirmed (${bookingCode})`,
        `${target.serviceName} at ${target.businessName}.`,
        'success'
      );

      return { ok: true, booking: newBooking };
    },
    [currentUser, state.slots, state.bookings, pushToast]
  );

  const cancelBooking = useCallback(
    (bookingId: string): { ok: true } | { ok: false; error: string } => {
      if (!currentUser || currentUser.role !== 'customer') {
        return { ok: false, error: 'Please log in as a Customer to cancel a booking.' };
      }

      const targetBooking = state.bookings.find((b) => b.bookingId === bookingId);
      if (!targetBooking) {
        return { ok: false, error: 'Booking record not found.' };
      }
      if (targetBooking.customerId !== currentUser.userId) {
        return { ok: false, error: 'You can only cancel your own bookings.' };
      }
      if (targetBooking.status === 'cancelled') {
        return { ok: false, error: 'This booking has already been cancelled.' };
      }

      const nowIso = new Date().toISOString();

      setState((prev) => {
        const currentBooking = prev.bookings.find((b) => b.bookingId === bookingId);
        if (!currentBooking || currentBooking.status !== 'confirmed') {
          return prev;
        }

        // Reuse the exact same slotId without creating a duplicate appointment slot
        const slotExists = prev.slots.some((s) => s.slotId === currentBooking.slotId);
        const updatedSlots: AppointmentSlot[] = slotExists
          ? prev.slots.map((s) =>
              s.slotId === currentBooking.slotId
                ? {
                    ...s,
                    status: 'available',
                    bookedByUserId: undefined,
                    bookingId: undefined,
                    releasedAtIso: nowIso,
                    createdAtIso: nowIso,
                  }
                : s
            )
          : [
              {
                slotId: currentBooking.slotId,
                serviceName: currentBooking.serviceName,
                businessName: currentBooking.businessName,
                category: currentBooking.category,
                location: currentBooking.location,
                dateStr: currentBooking.dateStr,
                timeStr: currentBooking.timeStr,
                originalPrice: currentBooking.originalPrice,
                discountedPrice: currentBooking.paidPrice,
                status: 'available',
                releasedAtIso: nowIso,
                isDemo: true,
                createdAtIso: nowIso,
              },
              ...prev.slots,
            ];

        return {
          ...prev,
          slots: updatedSlots,
          bookings: prev.bookings.map((b) =>
            b.bookingId === bookingId
              ? { ...b, status: 'cancelled', cancelledAtIso: nowIso }
              : b
          ),
        };
      });

      pushToast(
        `Booking Cancelled (${targetBooking.bookingCode})`,
        `${targetBooking.serviceName} is available again in Explore Appointments.`,
        'info'
      );

      return { ok: true };
    },
    [currentUser, state.bookings, pushToast]
  );

  const publishSlot = useCallback(
    (
      input: NewSlotInput
    ): { ok: true; slot: AppointmentSlot } | { ok: false; error: string } => {
      if (!currentUser || currentUser.role !== 'provider') {
        return { ok: false, error: 'Please log in as a Provider to publish a slot.' };
      }

      const serviceName = input.serviceName.trim();
      const businessName = input.businessName.trim();
      const location = input.location.trim();
      const originalPrice = Math.round(Number(input.originalPrice));
      const discountedPrice = Math.round(Number(input.discountedPrice));

      if (!serviceName || !businessName || !location || !input.dateStr || !input.timeStr) {
        return { ok: false, error: 'Please fill in all appointment fields.' };
      }
      if (!Number.isFinite(originalPrice) || originalPrice <= 0) {
        return { ok: false, error: 'Enter a valid original price in INR.' };
      }
      if (!Number.isFinite(discountedPrice) || discountedPrice <= 0) {
        return { ok: false, error: 'Enter a valid discounted price in INR.' };
      }
      if (discountedPrice > originalPrice) {
        return {
          ok: false,
          error: 'Discounted price cannot be higher than the original price.',
        };
      }

      const newSlot: AppointmentSlot = {
        slotId: `slot_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        serviceName,
        businessName,
        category: inferCategory(serviceName, businessName),
        location,
        dateStr: input.dateStr,
        timeStr: formatTime24To12(input.timeStr),
        originalPrice,
        discountedPrice,
        status: 'available',
        isDemo: false,
        createdAtIso: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        slots: [newSlot, ...prev.slots],
      }));

      pushToast(
        'Appointment Slot Published',
        `${serviceName} is now live on Explore Appointments.`,
        'success'
      );

      return { ok: true, slot: newSlot };
    },
    [currentUser, pushToast]
  );

  const removeSlot = useCallback(
    (slotId: string) => {
      const target = state.slots.find((s) => s.slotId === slotId);
      if (!target || target.status !== 'available') return;

      setState((prev) => ({
        ...prev,
        slots: prev.slots.filter((s) => s.slotId !== slotId),
      }));

      pushToast('Slot Removed', `${target.serviceName} was removed from listings.`, 'info');
    },
    [state.slots, pushToast]
  );

  const availableSlots = useMemo(
    () =>
      state.slots
        .filter((s) => s.status === 'available')
        .sort((a, b) => new Date(b.createdAtIso).getTime() - new Date(a.createdAtIso).getTime()),
    [state.slots]
  );

  const confirmedBookings = useMemo(
    () => state.bookings.filter((b) => b.status === 'confirmed'),
    [state.bookings]
  );

  const customerBookings = useMemo(() => {
    if (!currentUser) return [];
    return state.bookings.filter((b) => b.customerId === currentUser.userId);
  }, [state.bookings, currentUser]);

  const totalRevenue = useMemo(
    () => confirmedBookings.reduce((sum, b) => sum + b.paidPrice, 0),
    [confirmedBookings]
  );

  const value: BorrowedTimeContextValue = {
    currentUser,
    slots: state.slots,
    availableSlots,
    bookings: state.bookings,
    confirmedBookings,
    customerBookings,
    totalRevenue,
    toasts,
    loginAsCustomer,
    loginAsSecondCustomer,
    loginAsProvider,
    logout,
    resetDemoData,
    bookSlot,
    cancelBooking,
    publishSlot,
    removeSlot,
    dismissToast,
  };

  return <BorrowedTimeContext.Provider value={value}>{children}</BorrowedTimeContext.Provider>;
};

export function useBorrowedTime(): BorrowedTimeContextValue {
  const ctx = useContext(BorrowedTimeContext);
  if (!ctx) throw new Error('useBorrowedTime must be used inside BorrowedTimeProvider');
  return ctx;
}
