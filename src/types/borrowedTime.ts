export type ServiceCategory = 'Salons' | 'Fitness' | 'Tutors' | 'Consultants';

export type AccountRole = 'customer' | 'provider';

export type SlotStatus = 'available' | 'booked';

export type BookingStatus = 'confirmed' | 'cancelled';

export type PaymentMethod = 'UPI (Demo)' | 'PhonePe (Demo)' | 'Card (Demo)';

export type AppSection =
  | 'explore'
  | 'my-bookings'
  | 'list-slot'
  | 'provider-dashboard';

export interface DemoUser {
  userId: string;
  fullName: string;
  email: string;
  role: AccountRole;
  businessName?: string;
  location: string;
}

export interface AppointmentSlot {
  slotId: string;
  serviceName: string;
  businessName: string;
  category: ServiceCategory;
  location: string;
  dateStr: string; // YYYY-MM-DD
  timeStr: string; // e.g., "04:00 PM"
  originalPrice: number;
  discountedPrice: number;
  status: SlotStatus;
  bookedByUserId?: string;
  bookingId?: string;
  releasedAtIso?: string;
  isDemo: boolean;
  createdAtIso: string;
}

export interface BookingRecord {
  bookingId: string;
  bookingCode: string;
  slotId: string;
  customerId: string;
  customerName: string;
  serviceName: string;
  businessName: string;
  category: ServiceCategory;
  location: string;
  dateStr: string;
  timeStr: string;
  originalPrice: number;
  paidPrice: number;
  savings: number;
  paymentMethod: PaymentMethod;
  status: BookingStatus;
  isRebooked?: boolean;
  createdAtIso: string;
  cancelledAtIso?: string;
}

export interface NewSlotInput {
  serviceName: string;
  businessName: string;
  location: string;
  dateStr: string;
  timeStr: string;
  originalPrice: number;
  discountedPrice: number;
}
