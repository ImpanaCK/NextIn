import React, { useState } from 'react';
import { LogOut, Menu, X } from 'lucide-react';
import { useBorrowedTime } from '../context/BorrowedTimeContext';
import { AccountRole, AppSection } from '../types/borrowedTime';

interface TopNavProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  onOpenAuth: (preferredRole?: AccountRole) => void;
}

const NAV_ITEMS: { id: AppSection; label: string }[] = [
  { id: 'explore', label: 'Explore Appointments' },
  { id: 'my-bookings', label: 'My Bookings' },
  { id: 'list-slot', label: 'List a Slot' },
  { id: 'provider-dashboard', label: 'Provider Dashboard' },
];

export const TopNav: React.FC<TopNavProps> = ({ activeSection, onNavigate, onOpenAuth }) => {
  const { currentUser, logout } = useBorrowedTime();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (section: AppSection) => {
    setMobileOpen(false);
    onNavigate(section);
  };

  const handleLogout = () => {
    setMobileOpen(false);
    logout();
    onNavigate('explore');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E4DDD1]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('explore')}
          className="font-display text-xl font-bold tracking-tight text-[#49243E] hover:text-[#3A1C31] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          NextIn
        </button>

        {/* Zone 2: Four Clean Single-Line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#B9CDA6] text-[#49243E] font-semibold'
                    : 'text-[#5E545A] hover:text-[#49243E] hover:bg-[#F6F1E8]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Auth Action */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          {currentUser ? (
            <>
              <span className="text-xs font-medium text-[#5E545A] whitespace-nowrap shrink-0">
                {currentUser.fullName}{' '}
                <span className="text-[#49243E] font-semibold">
                  ({currentUser.role === 'provider' ? 'Provider' : 'Customer'})
                </span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E4DDD1] bg-[#F6F1E8] text-[#49243E] text-xs font-semibold hover:bg-[#B9CDA6]/45 hover:border-[#B9CDA6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-[#49243E]" />
                Log Out
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => onOpenAuth('customer')}
              className="px-4 py-2 rounded-xl bg-[#49243E] text-white text-sm font-semibold hover:bg-[#3A1C31] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Demo Login
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-xl text-[#49243E] hover:bg-[#F6F1E8] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E4DDD1] bg-white px-4 py-4 space-y-2 shadow-sm">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#B9CDA6] text-[#49243E] font-semibold'
                    : 'text-[#5E545A] hover:bg-[#F6F1E8] hover:text-[#49243E]'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div className="pt-3 mt-2 border-t border-[#E4DDD1]">
            {currentUser ? (
              <div className="flex items-center justify-between gap-3 px-1">
                <div className="text-xs text-[#5E545A]">
                  <div className="font-semibold text-[#302A2E]">{currentUser.fullName}</div>
                  <div className="text-[#49243E] font-medium">
                    {currentUser.role === 'provider' ? 'Demo Provider' : 'Demo Customer'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E4DDD1] bg-[#F6F1E8] text-[#49243E] text-xs font-semibold cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5 text-[#49243E]" />
                  Log Out
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('customer');
                }}
                className="w-full py-2.5 rounded-xl bg-[#49243E] text-white text-sm font-semibold hover:bg-[#3A1C31] transition-colors cursor-pointer"
              >
                Demo Login
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
