import React from 'react';
import { Building2, User, Users, X } from 'lucide-react';
import { useBorrowedTime } from '../context/BorrowedTimeContext';
import { AccountRole } from '../types/borrowedTime';

interface AuthModalProps {
  isOpen: boolean;
  preferredRole?: AccountRole;
  onClose: () => void;
  onSuccess: (role: AccountRole) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  preferredRole,
  onClose,
  onSuccess,
}) => {
  const { loginAsCustomer, loginAsSecondCustomer, loginAsProvider } = useBorrowedTime();

  if (!isOpen) return null;

  const handleCustomerLogin = () => {
    loginAsCustomer();
    onClose();
    onSuccess('customer');
  };

  const handleSecondCustomerLogin = () => {
    loginAsSecondCustomer();
    onClose();
    onSuccess('customer');
  };

  const handleProviderLogin = () => {
    loginAsProvider();
    onClose();
    onSuccess('provider');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#302A2E]/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white border border-[#E4DDD1] rounded-2xl shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-[#E4DDD1]">
          <div>
            <h2
              id="auth-modal-title"
              className="font-display text-xl font-bold text-[#49243E]"
            >
              Demo Login
            </h2>
            <p className="text-sm text-[#5E545A] mt-1">
              Choose a demo customer or provider account to test NextIn.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close login modal"
            className="p-1.5 rounded-lg text-[#5E545A] hover:bg-[#F6F1E8] hover:text-[#49243E] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-3">
          <button
            type="button"
            onClick={handleCustomerLogin}
            className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-4 ${
              preferredRole === 'customer'
                ? 'border-[#B9CDA6] bg-[#B9CDA6]/35'
                : 'border-[#E4DDD1] bg-white hover:border-[#B9CDA6] hover:bg-[#F6F1E8]'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-[#49243E] text-white flex items-center justify-center shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <div className="font-display text-base font-semibold text-[#49243E]">
                Customer A · Ananya Rao
              </div>
              <div className="text-xs text-[#302A2E] leading-relaxed">
                Indiranagar, Bengaluru · Browse slots, book, or cancel under My Bookings.
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={handleSecondCustomerLogin}
            className="w-full text-left p-4 rounded-xl border border-[#E4DDD1] bg-white hover:border-[#B9CDA6] hover:bg-[#F6F1E8] transition-all cursor-pointer flex items-start gap-4"
          >
            <div className="w-10 h-10 rounded-xl bg-[#D9A9B8]/45 text-[#49243E] flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <div className="font-display text-base font-semibold text-[#49243E]">
                Customer B · Rohan Mehta
              </div>
              <div className="text-xs text-[#302A2E] leading-relaxed">
                Koramangala, Bengaluru · Use to rebook a released appointment slot.
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={handleProviderLogin}
            className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-4 ${
              preferredRole === 'provider'
                ? 'border-[#B9CDA6] bg-[#B9CDA6]/35'
                : 'border-[#E4DDD1] bg-white hover:border-[#B9CDA6] hover:bg-[#F6F1E8]'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-[#B9CDA6] text-[#49243E] flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <div className="font-display text-base font-semibold text-[#49243E]">
                Provider · Kiran Verma
              </div>
              <div className="text-xs text-[#302A2E] leading-relaxed">
                Aura Botanical Studio (Demo) · View bookings, revenue, and publish slots.
              </div>
            </div>
          </button>
        </div>

        <div className="px-6 py-3.5 bg-[#F6F1E8] border-t border-[#E4DDD1] text-xs text-[#5E545A]">
          Demo mode persists all bookings, cancellations, and published slots in your browser.
        </div>
      </div>
    </div>
  );
};
