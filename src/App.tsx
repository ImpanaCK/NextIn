import React, { useState } from 'react';
import { Building2, Lock, User, X } from 'lucide-react';
import { BorrowedTimeProvider, useBorrowedTime } from './context/BorrowedTimeContext';
import { TopNav } from './components/TopNav';
import { AuthModal } from './components/AuthModal';
import { BookingModal } from './components/BookingModal';
import { ExploreAppointmentsPage } from './pages/ExploreAppointmentsPage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { ListSlotPage } from './pages/ListSlotPage';
import { ProviderDashboard } from './pages/ProviderDashboard';
import { AccountRole, AppointmentSlot, AppSection } from './types/borrowedTime';

const RoleAccessGate: React.FC<{
  requiredRole: AccountRole;
  sectionLabel: string;
  onLoginRequiredRole: () => void;
}> = ({ requiredRole, sectionLabel, onLoginRequiredRole }) => {
  return (
    <div className="max-w-lg mx-auto px-4 py-16 sm:py-20">
      <div className="bg-white border border-[#E4DDD1] rounded-2xl p-8 text-center space-y-5 shadow-xs">
        <div className="w-12 h-12 rounded-xl bg-[#B9CDA6]/45 text-[#49243E] flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-bold text-[#49243E]">
            {requiredRole === 'provider' ? 'Provider Login Required' : 'Customer Login Required'}
          </h1>
          <p className="text-sm text-[#302A2E] leading-relaxed">
            Log in with a demo {requiredRole} account to access <strong>{sectionLabel}</strong>.
          </p>
        </div>

        <button
          type="button"
          onClick={onLoginRequiredRole}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#49243E] text-white text-sm font-semibold hover:bg-[#3A1C31] transition-colors cursor-pointer"
        >
          {requiredRole === 'provider' ? (
            <>
              <Building2 className="w-4 h-4" />
              Log in as Demo Provider
            </>
          ) : (
            <>
              <User className="w-4 h-4" />
              Log in as Demo Customer
            </>
          )}
        </button>
      </div>
    </div>
  );
};

const NextInAppShell: React.FC = () => {
  const {
    currentUser,
    toasts,
    dismissToast,
    loginAsCustomer,
    loginAsProvider,
  } = useBorrowedTime();

  const [activeSection, setActiveSection] = useState<AppSection>('explore');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authPreferredRole, setAuthPreferredRole] = useState<AccountRole | undefined>(undefined);
  const [bookingSlot, setBookingSlot] = useState<AppointmentSlot | null>(null);

  const navigate = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAuth = (preferredRole?: AccountRole) => {
    setAuthPreferredRole(preferredRole);
    setAuthModalOpen(true);
  };

  const handleAuthSuccess = (role: AccountRole) => {
    if (role === 'provider') {
      navigate('provider-dashboard');
    } else {
      navigate('explore');
    }
  };

  const handleQuickProviderLogin = () => {
    loginAsProvider();
    navigate('provider-dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E8] text-[#302A2E]">
      <TopNav activeSection={activeSection} onNavigate={navigate} onOpenAuth={openAuth} />

      <main className="flex-1">
        {activeSection === 'explore' && (
          <ExploreAppointmentsPage
            onBookSlot={(slot) => setBookingSlot(slot)}
            onQuickProviderLogin={handleQuickProviderLogin}
          />
        )}

        {activeSection === 'my-bookings' &&
          (currentUser?.role === 'customer' ? (
            <MyBookingsPage onExplore={() => navigate('explore')} />
          ) : (
            <RoleAccessGate
              requiredRole="customer"
              sectionLabel="My Bookings"
              onLoginRequiredRole={loginAsCustomer}
            />
          ))}

        {activeSection === 'list-slot' &&
          (currentUser?.role === 'provider' ? (
            <ListSlotPage onPublished={() => navigate('provider-dashboard')} />
          ) : (
            <RoleAccessGate
              requiredRole="provider"
              sectionLabel="List a Slot"
              onLoginRequiredRole={loginAsProvider}
            />
          ))}

        {activeSection === 'provider-dashboard' &&
          (currentUser?.role === 'provider' ? (
            <ProviderDashboard onListNewSlot={() => navigate('list-slot')} />
          ) : (
            <RoleAccessGate
              requiredRole="provider"
              sectionLabel="Provider Dashboard"
              onLoginRequiredRole={loginAsProvider}
            />
          ))}
      </main>

      <footer className="border-t border-[#E4DDD1] bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5E545A]">
          <span>
            <strong className="font-display text-[#49243E]">NextIn</strong> · Give Unused Time a
            Second Chance
          </span>
          <span>Bengaluru Startup Prototype · Demo Data &amp; Simulated Payments</span>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal
        isOpen={authModalOpen}
        preferredRole={authPreferredRole}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      <BookingModal
        slot={bookingSlot}
        onClose={() => setBookingSlot(null)}
        onViewMyBookings={() => navigate('my-bookings')}
      />

      {/* Toast Feedback */}
      <div
        aria-live="polite"
        className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`pointer-events-auto rounded-xl border px-4 py-3 shadow-lg bg-white flex items-start justify-between gap-3 ${
              t.variant === 'error'
                ? 'border-[#D9A9B8]'
                : t.variant === 'success'
                ? 'border-[#B9CDA6]'
                : 'border-[#E4DDD1]'
            }`}
          >
            <div className="space-y-0.5">
              <div className="text-xs font-bold text-[#49243E]">{t.title}</div>
              {t.description && <div className="text-xs text-[#302A2E]">{t.description}</div>}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(t.id)}
              aria-label="Dismiss notification"
              className="text-[#5E545A] hover:text-[#49243E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <BorrowedTimeProvider>
      <NextInAppShell />
    </BorrowedTimeProvider>
  );
}
