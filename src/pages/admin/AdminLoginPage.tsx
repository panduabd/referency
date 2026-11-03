import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { Shield, Shield as ShieldAlert, ArrowRight, ArrowLeft } from 'pixelarticons/react';
import { Button03 } from '@/components/ui/pixel-broke-button';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginAdmin } = useAppStore();

  const handleSelectRole = (role: 'Super Admin' | 'Admin') => {
    loginAdmin(role);
    navigate('/admin/curation');
  };

  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 flex flex-col justify-between p-6">
      <div className="max-w-md w-full mx-auto pt-8">
        <Button03
          variant="link"
          size="sm"
          onClick={() => navigate('/discover')}
          className="inline-flex items-center gap-2 text-xs text-neutral-400 hover:text-white transition"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          <span>Back to Referency User App</span>
        </Button03>
      </div>

      <div className="max-w-md w-full mx-auto my-auto p-8 bg-neutral-950 border border-neutral-800 rounded-3xl shadow-2xl">
        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white mb-4">
          <Shield className="w-5 h-5 text-brand-400" />
        </div>

        <h1 className="text-xl font-bold tracking-tight text-white">
          Admin Portal Authentication
        </h1>
        <p className="text-xs text-neutral-400 mt-1 mb-6 leading-relaxed">
          Clean minimalism administrative console. Choose your administrative session role below to enter.
        </p>

        <div className="space-y-3">
          {/* Super Admin Choice */}
          <Button03
            variant="secondary"
            size="lg"
            onClick={() => handleSelectRole('Super Admin')}
            className="w-full flex items-center justify-between p-4 group text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold text-xs">
                SA
              </div>
              <div>
                <p className="text-sm font-semibold text-white group-hover:text-purple-300 transition">
                  Super Admin
                </p>
                <p className="text-[11px] text-neutral-400">
                  Full control: Curation + Category/Tags + Admin Team Management
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:translate-x-1 transition-transform ml-2" />
          </Button03>

          {/* Admin Choice */}
          <Button03
            variant="secondary"
            size="lg"
            onClick={() => handleSelectRole('Admin')}
            className="w-full flex items-center justify-between p-4 group text-left"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold text-xs">
                AD
              </div>
              <div>
                <p className="text-sm font-semibold text-white group-hover:text-blue-300 transition">
                  Admin (Curator)
                </p>
                <p className="text-[11px] text-neutral-400">
                  Curation reviews: Approve/Reject submissions & edit tags
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:translate-x-1 transition-transform ml-2" />
          </Button03>
        </div>

        <div className="mt-8 pt-4 border-t border-neutral-850 text-[11px] text-neutral-500 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
          <span>Access strictly restricted by URL path /admin</span>
        </div>
      </div>

      <div className="text-center text-xs text-neutral-600 pb-4">
        Referency Administrative Console • Clean Minimalism
      </div>
    </div>
  );
};
