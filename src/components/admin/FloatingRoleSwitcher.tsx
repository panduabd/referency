import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { 
  RiShieldStarLine as ShieldStar, 
  RiShieldUserLine as ShieldUser,
  RiArrowLeftRightLine as SwitchIcon
} from '@remixicon/react';

export const FloatingRoleSwitcher: React.FC = () => {
  const { adminSession, switchAdminRole } = useAppStore();

  if (!adminSession) return null;

  const currentRole = adminSession.role;
  const isSuperAdmin = currentRole === 'Super Admin';
  const targetRole = isSuperAdmin ? 'Contributor' : 'Super Admin';

  return (
    <aside 
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-white/95 backdrop-blur-md border border-neutral-200/90 shadow-elevated rounded-full p-1.5 pl-3 text-xs transition-all hover:border-neutral-300"
      aria-label="Prototype Role Switcher"
    >
      <div className="flex items-center gap-2">
        <span 
          className={`flex items-center justify-center w-6 h-6 rounded-full text-white ${
            isSuperAdmin ? 'bg-gradient-to-tr from-purple-600 to-indigo-600' : 'bg-gradient-to-tr from-sky-500 to-blue-600'
          }`}
        >
          {isSuperAdmin ? (
            <ShieldStar className="w-3.5 h-3.5" />
          ) : (
            <ShieldUser className="w-3.5 h-3.5" />
          )}
        </span>
        <div className="flex flex-col leading-tight pr-1">
          <span className="text-[10px] text-neutral-400 font-medium">Role Prototype</span>
          <span className="font-bold text-neutral-900 tracking-tight">
            {currentRole}
          </span>
        </div>
      </div>

      <button
        onClick={() => switchAdminRole(targetRole)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-semibold transition active:scale-95"
        title={`Ganti peran ke ${targetRole}`}
      >
        <SwitchIcon className="w-3.5 h-3.5 text-neutral-500" />
        <span>Ganti ke {targetRole}</span>
      </button>
    </aside>
  );
};
