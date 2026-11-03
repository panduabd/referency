import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Google, Close as X, Sparkles, Mail, ArrowRight, Shield as ShieldCheck, Check } from 'pixelarticons/react';
import { Button03 } from '@/components/ui/pixel-broke-button';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, authModalReason, closeAuthModal, loginAsUser } = useAppStore();
  const [email, setEmail] = useState('');
  const [step, setStep] = useState<'options' | 'otp'>('options');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    if (!email || !email.includes('@')) return;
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

  const resetState = () => {
    setEmail('');
    setStep('options');
    setOtp(['', '', '', '', '', '']);
  };

  const handleClose = () => {
    resetState();
    closeAuthModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm transition-opacity" 
        onClick={handleClose}
      />

      {/* Modal Dialog */}
      <div role="dialog" aria-modal="true" aria-labelledby="auth-title" className="relative w-full max-w-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-[2px] shadow-2xl overflow-hidden p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
        <Button03
          onClick={handleClose}
          aria-label="Close login"
          variant="ghost"
          size="icon-sm"
          className="absolute top-4 right-4"
        >
          <X className="w-5 h-5" />
        </Button03>

        <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400 font-semibold text-xs tracking-wider uppercase mb-2">
          <Sparkles className="w-4 h-4" />
          <span>Referency Access</span>
        </div>

        <h3 id="auth-title" className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-50 tracking-tight">
          {authModalReason || 'Join Referency'}
        </h3>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 mb-6">
          Discover more brand references and keep your inspiration together in collections.
        </p>

        {step === 'options' ? (
          <div className="space-y-4">
            {/* Google OAuth Simulation Button */}
            <Button03
              onClick={handleGoogleLogin}
              disabled={isSubmitting}
              variant="primary"
              size="lg"
              className="w-full"
            >
              <Google className="w-5 h-5 mr-2" aria-hidden="true" />
              <span>Continue with Google</span>
            </Button03>

            <div className="relative flex items-center justify-center my-4">
              <div className="border-t border-neutral-200 dark:border-neutral-800 w-full" />
              <span className="bg-white dark:bg-neutral-900 px-3 text-xs uppercase tracking-wider text-neutral-400 font-medium">
                Or magic code
              </span>
            </div>

            {/* Email form */}
            <form onSubmit={handleSendEmail} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-[2px] text-sm focus:outline-none focus:ring-2 focus:ring-neutral-950 transition text-neutral-900 dark:text-neutral-100"
                  />
                </div>
              </div>

              <Button03
                type="submit"
                variant="secondary"
                size="md"
                className="w-full"
              >
                <span>Send One-Time Code</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button03>
            </form>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-3 bg-neutral-100 dark:bg-neutral-800 rounded-[2px] text-xs text-neutral-600 dark:text-neutral-300">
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
                    className="w-11 h-12 text-center text-lg font-bold bg-neutral-50 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-[2px] focus:ring-2 focus:ring-neutral-950 focus:outline-none"
                  />
                ))}
              </div>
            </div>

            <div className="pt-2">
              <Button03
                type="button"
                onClick={() => {
                  setOtp(['1', '2', '3', '4', '5', '6']);
                  handleOtpSubmit('123456');
                }}
                variant="primary"
                size="md"
                className="w-full"
              >
                <Check className="w-4 h-4 mr-2" />
                <span>Fill Demo Code & Confirm (123456)</span>
              </Button03>
            </div>

            <Button03
              onClick={() => setStep('options')}
              variant="link"
              size="sm"
              className="text-xs text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 block text-center w-full mt-2"
            >
              Use a different email or sign in with Google
            </Button03>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-center gap-2 text-xs text-neutral-400">
          <ShieldCheck className="w-4 h-4 text-neutral-500" />
          <span>Sign in with Google or an email code. No password needed.</span>
        </div>
      </div>
    </div>
  );
};
