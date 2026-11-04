import React, { useState, useRef, useCallback } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Google, Close as X, Mail, ArrowRight, Check } from 'pixelarticons/react';
import iconLogoColor from '../../image/ICONLOGO_COLOR.png';
import iconLogoWhite from '../../image/ICONLOGO_WHITE.png';
import { useDialogAccessibility } from '../lib/useDialogAccessibility';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, authModalReason, closeAuthModal, loginAsUser } = useAppStore();
  const [email, setEmail] = useState('');
  const [step, setStep] = useState<'options' | 'otp'>('options');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const resetState = useCallback(() => {
    setEmail('');
    setStep('options');
    setOtp(['', '', '', '', '', '']);
    setIsSubmitting(false);
  }, []);

  const handleClose = useCallback(() => {
    resetState();
    closeAuthModal();
  }, [resetState, closeAuthModal]);

  useDialogAccessibility({
    isOpen: isAuthModalOpen,
    onClose: handleClose,
    dialogRef,
  });

  if (!isAuthModalOpen) return null;

  const handleGoogleLogin = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      loginAsUser();
      setIsSubmitting(false);
      resetState();
    }, 400);
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const inputEl = form?.querySelector<HTMLInputElement>('input[type="email"]');
    const targetVal = email || inputEl?.value || '';
    if (!targetVal || !targetVal.includes('@')) return;
    if (targetVal !== email) setEmail(targetVal);
    setStep('otp');
  };

  const handleOtpSubmit = (_code?: string) => {
    setIsSubmitting(true);
    setTimeout(() => {
      loginAsUser();
      setIsSubmitting(false);
      resetState();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm transition-opacity" 
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div 
        ref={dialogRef}
        role="dialog" 
        aria-modal="true" 
        aria-labelledby="auth-title" 
        className="relative w-full max-w-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[10px] shadow-2xl p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close login"
          className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Icon & Concise Header */}
        <div className="mb-6">
          <div className="mb-3">
            <img 
              src={iconLogoColor} 
              alt="Referency" 
              className="w-8 h-8 object-contain dark:hidden" 
            />
            <img 
              src={iconLogoWhite} 
              alt="Referency" 
              className="w-8 h-8 object-contain hidden dark:block" 
            />
          </div>
          <h3 id="auth-title" className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-50 tracking-tight">
            {authModalReason || 'Welcome to Referency'}
          </h3>
        </div>

        {step === 'options' ? (
          <div className="space-y-4">
            {/* Google OAuth Simulation Button */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-neutral-900 hover:bg-neutral-800 dark:bg-white dark:hover:bg-neutral-100 text-white dark:text-neutral-900 font-medium rounded-full transition shadow-sm disabled:opacity-50"
            >
              <Google className="w-5 h-5" aria-hidden="true" />
              <span>{isSubmitting ? 'Signing in…' : 'Continue with Google'}</span>
            </button>

            <div className="relative flex items-center justify-center my-4">
              <div className="border-t border-neutral-200 dark:border-neutral-800 w-full" />
              <span className="bg-white dark:bg-neutral-900 px-3 text-xs uppercase tracking-wider text-neutral-400 font-medium">
                Or magic code
              </span>
            </div>

            {/* Email form */}
            <form onSubmit={handleSendEmail} className="space-y-3">
              <div>
                <label htmlFor="auth-email-input" className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    id="auth-email-input"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-[8px] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-950 transition text-neutral-900 dark:text-neutral-100"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-900 dark:text-neutral-100 font-medium rounded-full text-sm transition disabled:opacity-50"
              >
                <span>Send One-Time Code</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-[8px] text-xs text-neutral-600 dark:text-neutral-300">
              We simulated sending a 6-digit security code to <strong className="text-neutral-900 dark:text-neutral-100">{email}</strong>.
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Enter 6-Digit Code
              </label>
              <div className="flex justify-between gap-2">
                {[0, 1, 2, 3, 4, 5].map((index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength={1}
                    value={otp[index]}
                    aria-label={`Digit ${index + 1}`}
                    onChange={(e) => {
                      const val = e.target.value;
                      const next = [...otp];
                      next[index] = val;
                      setOtp(next);
                      if (val && e.target.nextElementSibling) {
                        (e.target.nextElementSibling as HTMLInputElement).focus();
                      }
                      if (next.every(ch => ch.length > 0)) {
                        handleOtpSubmit(next.join(''));
                      }
                    }}
                    className="w-11 h-12 text-center text-lg font-bold bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-[8px] focus:ring-2 focus:ring-neutral-950 focus:outline-none"
                  />
                ))}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                aria-label="Confirm demo code"
                disabled={isSubmitting}
                onClick={() => {
                  setOtp(['1', '2', '3', '4', '5', '6']);
                  handleOtpSubmit('123456');
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-neutral-950 hover:bg-neutral-700 text-white font-medium rounded-full text-sm transition shadow-sm disabled:opacity-50"
              >
                <Check className="w-4 h-4" />
                <span>{isSubmitting ? 'Confirming…' : 'Fill Demo Code & Confirm (123456)'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setStep('options')}
              className="text-xs text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 block text-center w-full mt-2"
            >
              Use a different email or sign in with Google
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
