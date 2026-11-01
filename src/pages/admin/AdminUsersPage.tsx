import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { defaultAdminUsers } from '../../lib/mockData';
import { AdminUser, AdminRole } from '../../types';

export const AdminUsersPage: React.FC = () => {
  const { adminSession, addToast } = useAppStore();
  const [team, setTeam] = useState<AdminUser[]>(defaultAdminUsers);

  if (!adminSession || adminSession.role !== 'Super Admin') {
    return (
      <div className="p-8 text-center text-rose-400">
        Access Denied. Only Super Admin can manage administrative users.
      </div>
    );
  }

  const handleRoleChange = (id: string, newRole: AdminRole) => {
    setTeam(prev => prev.map(m => m.id === id ? { ...m, role: newRole } : m));
    addToast({
      title: 'Role updated',
      description: `Admin role changed to ${newRole}.`,
      type: 'success'
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <span>Admin Team Management</span>
          <span className="text-xs font-mono font-normal px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800/40">
            Super Admin Only
          </span>
        </h1>
        <p className="text-xs text-neutral-400 mt-0.5">
          Manage platform administrators and assign Super Admin or Curator roles.
        </p>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-xl max-w-4xl">
        <table className="w-full text-left text-xs text-neutral-300">
          <thead className="bg-neutral-950/80 text-neutral-400 uppercase text-[10px] tracking-wider border-b border-neutral-800">
            <tr>
              <th className="py-3 px-4">Admin User</th>
              <th className="py-3 px-4">Email</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-800/60 font-sans">
            {team.map((user) => (
              <tr key={user.id} className="hover:bg-neutral-850/40 transition">
                <td className="py-3 px-4 flex items-center gap-3">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full object-cover border border-neutral-800"
                  />
                  <div>
                    <p className="font-semibold text-white">{user.name}</p>
                    <p className="text-[11px] text-neutral-500">ID: {user.id}</p>
                  </div>
                </td>
                <td className="py-3 px-4 text-neutral-400 font-mono">
                  {user.email}
                </td>
                <td className="py-3 px-4">
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.id, e.target.value as AdminRole)}
                    className="bg-neutral-950 border border-neutral-800 text-white rounded-lg px-2.5 py-1 text-xs focus:ring-1 focus:ring-brand-500"
                  >
                    <option value="Super Admin">Super Admin</option>
                    <option value="Admin">Admin (Curator)</option>
                  </select>
                </td>
                <td className="py-3 px-4 text-right text-neutral-500">
                  <span className="text-[11px] text-emerald-400">Active</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
