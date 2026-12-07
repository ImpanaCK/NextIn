import {
  AppointmentSlot,
  BookingRecord,
  DemoUser,
  ServiceCategory,
} from '../types/borrowedTime';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Salons',
  'Fitness',
  'Tutors',
  'Consultants',
];

export const BENGALURU_LOCATIONS: string[] = [
  'Indiranagar, Bengaluru',
  'Koramangala, Bengaluru',
  'Jayanagar, Bengaluru',
  'MG Road, Bengaluru',
  'HSR Layout, Bengaluru',
  'Whitefield, Bengaluru',
];

export const CATEGORY_IMAGES: Record<ServiceCategory, string> = {
  Salons: '/src/assets/images/cat_salon_spa_1796658576497.jpg',
  Fitness: '/src/assets/images/cat_fitness_trainer_1796658576832.jpg',
  Tutors: '/src/assets/images/cat_tutoring_coaching_1796658578059.jpg',
  Consultants: '/src/assets/images/cat_consulting_office_1796658578130.jpg',
};

export const DEMO_CUSTOMER_USER: DemoUser = {
  userId: 'demo_customer_ananya',
  fullName: 'Ananya Rao',
  email: 'ananya.rao@demo.nextin.in',
  role: 'customer',
  location: 'Indiranagar, Bengaluru',
};

export const DEMO_CUSTOMER_SECOND: DemoUser = {
  userId: 'demo_customer_rohan',
  fullName: 'Rohan Mehta',
  email: 'rohan.mehta@demo.nextin.in',
  role: 'customer',
  location: 'Koramangala, Bengaluru',
};

export const DEMO_PROVIDER_USER: DemoUser = {
  userId: 'demo_provider_kiran',
  fullName: 'Kiran Verma',
  email: 'kiran@aurabotanical.demo.in',
  role: 'provider',
  businessName: 'Aura Botanical Studio',
  location: 'Indiranagar, Bengaluru',
};

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDateYmd(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatFriendlyDate(dateStr: string): string {
  const today = formatDateYmd(new Date());
  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrow = formatDateYmd(tomorrowDate);

  if (dateStr === today) return 'Today';
  if (dateStr === tomorrow) return 'Tomorrow';

  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;

  return parsed.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
}

export function formatTimestampFriendly(isoStr: string): string {
  const parsed = new Date(isoStr);
  if (Number.isNaN(parsed.getTime())) return isoStr;

  const datePart = formatFriendlyDate(formatDateYmd(parsed));
  const timePart = parsed.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  return `${datePart}, ${timePart}`;
}

export function formatTime24To12(time24: string): string {
  if (!time24 || !time24.includes(':')) return time24;
  if (/am|pm/i.test(time24)) return time24;
  const [hRaw, mRaw] = time24.split(':');
  const hourNum = parseInt(hRaw, 10);
  if (Number.isNaN(hourNum)) return time24;
  const meridiem = hourNum >= 12 ? 'PM' : 'AM';
  const hour12 = hourNum % 12 === 0 ? 12 : hourNum % 12;
  return `${String(hour12).padStart(2, '0')}:${mRaw || '00'} ${meridiem}`;
}

export function getDiscountPercent(originalPrice: number, discountedPrice: number): number {
  if (originalPrice <= 0 || discountedPrice >= originalPrice) return 0;
  return Math.round(((originalPrice - discountedPrice) / originalPrice) * 100);
}

function addDaysYmd(daysFromToday: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  return formatDateYmd(d);
}

export function createInitialDemoSlots(): AppointmentSlot[] {
  const today = addDaysYmd(0);
  const tomorrow = addDaysYmd(1);
  const now = Date.now();

  return [
    {
      slotId: 'slot_demo_salon_1',
      serviceName: 'Haircut & Botanical Blowout',
      businessName: 'Aura Botanical Studio (Demo)',
      category: 'Salons',
      location: 'Indiranagar, Bengaluru',
      dateStr: today,
      timeStr: '04:00 PM',
      originalPrice: 800,
      discountedPrice: 600,
      status: 'available',
      isDemo: true,
      createdAtIso: new Date(now - 1000 * 60 * 15).toISOString(),
    },
    {
      slotId: 'slot_demo_fitness_1',
      serviceName: '1-on-1 Personal Trainer Session',
      businessName: 'Kinetix Movement Lab (Demo)',
      category: 'Fitness',
      location: 'Koramangala, Bengaluru',
      dateStr: today,
      timeStr: '06:30 PM',
      originalPrice: 1000,
      discountedPrice: 700,
      status: 'available',
      isDemo: true,
      createdAtIso: new Date(now - 1000 * 60 * 30).toISOString(),
    },
    {
      slotId: 'slot_demo_tutor_1',
      serviceName: 'Mathematics & Calculus Tutoring',
      businessName: 'Ramanujan Study Collective (Demo)',
      category: 'Tutors',
      location: 'Jayanagar, Bengaluru',
      dateStr: today,
      timeStr: '05:30 PM',
      originalPrice: 500,
      discountedPrice: 400,
      status: 'available',
      isDemo: true,
      createdAtIso: new Date(now - 1000 * 60 * 45).toISOString(),
    },
    {
      slotId: 'slot_demo_consultant_1',
      serviceName: 'Startup Tax & GST Consultation',
      businessName: 'Deccan Strategy Partners (Demo)',
      category: 'Consultants',
      location: 'MG Road, Bengaluru',
      dateStr: tomorrow,
      timeStr: '11:30 AM',
      originalPrice: 1500,
      discountedPrice: 1200,
      status: 'available',
      isDemo: true,
      createdAtIso: new Date(now - 1000 * 60 * 60).toISOString(),
    },
    {
      slotId: 'slot_demo_salon_2',
      serviceName: 'Express Hair Spa & Scalp Care',
      businessName: 'Veda Calm Salon (Demo)',
      category: 'Salons',
      location: 'HSR Layout, Bengaluru',
      dateStr: tomorrow,
      timeStr: '02:00 PM',
      originalPrice: 1200,
      discountedPrice: 850,
      status: 'available',
      isDemo: true,
      createdAtIso: new Date(now - 1000 * 60 * 75).toISOString(),
    },
    {
      slotId: 'slot_demo_fitness_2',
      serviceName: 'Strength & Mobility Coaching',
      businessName: 'IronRoot Fitness Studio (Demo)',
      category: 'Fitness',
      location: 'Whitefield, Bengaluru',
      dateStr: tomorrow,
      timeStr: '07:30 AM',
      originalPrice: 900,
      discountedPrice: 650,
      status: 'available',
      isDemo: true,
      createdAtIso: new Date(now - 1000 * 60 * 90).toISOString(),
    },
    {
      slotId: 'slot_demo_seed_booked_1',
      serviceName: 'Classic Haircut & Styling',
      businessName: 'Aura Botanical Studio (Demo)',
      category: 'Salons',
      location: 'Indiranagar, Bengaluru',
      dateStr: today,
      timeStr: '01:00 PM',
      originalPrice: 800,
      discountedPrice: 600,
      status: 'booked',
      bookedByUserId: DEMO_CUSTOMER_SECOND.userId,
      bookingId: 'bk_demo_seed_1',
      isDemo: true,
      createdAtIso: new Date(now - 1000 * 60 * 150).toISOString(),
    },
  ];
}

export function createInitialDemoBookings(): BookingRecord[] {
  return [
    {
      bookingId: 'bk_demo_seed_1',
      bookingCode: 'NI-BLR-4108',
      slotId: 'slot_demo_seed_booked_1',
      customerId: DEMO_CUSTOMER_SECOND.userId,
      customerName: DEMO_CUSTOMER_SECOND.fullName,
      serviceName: 'Classic Haircut & Styling',
      businessName: 'Aura Botanical Studio (Demo)',
      category: 'Salons',
      location: 'Indiranagar, Bengaluru',
      dateStr: addDaysYmd(0),
      timeStr: '01:00 PM',
      originalPrice: 800,
      paidPrice: 600,
      savings: 200,
      paymentMethod: 'UPI (Demo)',
      status: 'confirmed',
      createdAtIso: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    },
  ];
}
