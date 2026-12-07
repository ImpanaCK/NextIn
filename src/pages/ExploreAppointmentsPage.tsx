import React, { useMemo, useState } from 'react';
import { Building2, Search, User, X } from 'lucide-react';
import { useBorrowedTime } from '../context/BorrowedTimeContext';
import { SERVICE_CATEGORIES } from '../data/bengaluruDemoData';
import { SlotCard } from '../components/SlotCard';
import { AppointmentSlot, ServiceCategory } from '../types/borrowedTime';

interface ExploreAppointmentsPageProps {
  onBookSlot: (slot: AppointmentSlot) => void;
  onQuickProviderLogin: () => void;
}

export const ExploreAppointmentsPage: React.FC<ExploreAppointmentsPageProps> = ({
  onBookSlot,
  onQuickProviderLogin,
}) => {
  const { currentUser, availableSlots, loginAsCustomer } = useBorrowedTime();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'All'>('All');

  const filteredSlots = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return availableSlots.filter((slot) => {
      if (selectedCategory !== 'All' && slot.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        slot.serviceName.toLowerCase().includes(q) ||
        slot.businessName.toLowerCase().includes(q) ||
        slot.location.toLowerCase().includes(q) ||
        slot.category.toLowerCase().includes(q)
      );
    });
  }, [availableSlots, searchQuery, selectedCategory]);

  const hasFilters = searchQuery.trim().length > 0 || selectedCategory !== 'All';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Compact Startup Intro Banner (Pistachio Green primary brand highlight) */}
      <section className="bg-[#B9CDA6] border border-[#A5BC90] rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-semibold text-[#49243E]">
              NextIn Bengaluru Prototype · Demo Listings
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#49243E] tracking-tight text-balance">
              Give unused appointment time a second chance.
            </h1>
            <p className="text-sm sm:text-base text-[#302A2E] leading-relaxed">
              Book cancelled last-minute appointments from local Bengaluru salons, fitness trainers,
              tutors, and consultants at discounted prices.
            </p>
          </div>

          {!currentUser && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={loginAsCustomer}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#49243E] text-white text-sm font-semibold hover:bg-[#3A1C31] transition-colors whitespace-nowrap cursor-pointer"
              >
                <User className="w-4 h-4" />
                Customer Login
              </button>
              <button
                type="button"
                onClick={onQuickProviderLogin}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#49243E]/25 bg-white text-[#49243E] text-sm font-semibold hover:bg-[#F6F1E8] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-[#49243E]" />
                Provider Login
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Search & Category Filter Controls */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#5E545A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by service or business name..."
              aria-label="Search appointments by service or business name"
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-[#E4DDD1] text-sm text-[#302A2E] placeholder:text-[#5E545A]/75 focus:outline-none focus:border-[#49243E] focus:ring-2 focus:ring-[#49243E]/15 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#5E545A] hover:bg-[#F6F1E8] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Segmented Category Filter */}
          <div
            role="group"
            aria-label="Filter appointments by category"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0"
          >
            {(['All', ...SERVICE_CATEGORIES] as const).map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#B9CDA6] text-[#49243E] font-semibold shadow-xs'
                      : 'bg-white border border-[#E4DDD1] text-[#5E545A] hover:bg-[#B9CDA6]/30 hover:text-[#49243E]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between text-xs text-[#5E545A]">
          <span>
            Showing{' '}
            <strong className="font-semibold text-[#302A2E] tabular-nums">
              {filteredSlots.length}
            </strong>{' '}
            available {filteredSlots.length === 1 ? 'appointment' : 'appointments'} in Bengaluru
          </span>
          <span>Fictional demo businesses &amp; pricing (INR)</span>
        </div>
      </section>

      {/* Appointment Grid */}
      {filteredSlots.length > 0 ? (
        <section
          aria-label="Available appointments"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredSlots.map((slot) => (
            <SlotCard key={slot.slotId} slot={slot} onBookNow={onBookSlot} />
          ))}
        </section>
      ) : (
        <section className="bg-white border border-[#E4DDD1] rounded-2xl p-10 text-center space-y-4">
          <h2 className="font-display text-lg font-semibold text-[#49243E]">
            No matching appointments found
          </h2>
          <p className="text-sm text-[#5E545A] max-w-md mx-auto">
            {hasFilters
              ? 'Try clearing your search or choosing another category to see all available Bengaluru slots.'
              : 'All currently listed demo slots have been booked. Log in as a provider to publish a new slot.'}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-4 py-2 rounded-xl bg-[#49243E] text-white text-sm font-semibold hover:bg-[#3A1C31] transition-colors cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </section>
      )}
    </div>
  );
};
