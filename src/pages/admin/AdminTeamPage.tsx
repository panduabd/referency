import React, { useState, useMemo } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { AdminUser, AdminRole } from '../../types';
import { Card, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableHead, 
  TableRow, 
  TableCell 
} from '../../components/ui/table';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter 
} from '../../components/ui/dialog';
import { 
  RiAddLine, 
  RiSearchLine, 
  RiShieldUserLine, 
  RiEditLine 
} from '@remixicon/react';

export const AdminTeamPage: React.FC = () => {
  const { adminSession, switchAdminRole, adminTeam: adminUsers, addAdminUser, updateAdminUser, toggleAdminStatus } = useAppStore();

  const isSuperAdmin = adminSession?.role === 'Super Admin';

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Aktif' | 'Nonaktif'>('all');

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState<AdminUser | null>(null);

  // Form states
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [roleInput, setRoleInput] = useState<AdminRole>('Contributor');

  // Filtered admins
  const filteredAdmins = useMemo(() => {
    return adminUsers.filter(a => {
      if (statusFilter !== 'all' && a.status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        return a.name.toLowerCase().includes(q) || a.email.toLowerCase().includes(q) || a.role.toLowerCase().includes(q);
      }
      return true;
    });
  }, [adminUsers, statusFilter, search]);

  const formatLastActive = (dateStr?: string) => {
    if (!dateStr) return '—';
    const date = new Date(dateStr);
    const now = new Date('2026-11-05T02:55:00Z');
    const diffMs = Math.max(0, now.getTime() - date.getTime());
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${Math.max(1, diffMins)}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (!isSuperAdmin) {
    return (
      <Card className="max-w-md mx-auto my-12 p-8 text-center">
        <RiShieldUserLine className="w-8 h-8 text-amber-500 mx-auto mb-2" />
        <CardTitle className="text-sm font-bold">Super Admin Access Only</CardTitle>
        <p className="text-xs text-neutral-500 mt-1 mb-4">
          Team account management is restricted to Super Admin.
        </p>
        <Button onClick={() => switchAdminRole('Super Admin')} size="sm">
          Switch to Super Admin
        </Button>
      </Card>
    );
  }

  const handleOpenAdd = () => {
    setNameInput('');
    setEmailInput('');
    setRoleInput('Contributor');
    setIsAddModalOpen(true);
  };

  const handleSaveAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || !emailInput.trim()) return;

    addAdminUser({
      name: nameInput.trim(),
      email: emailInput.trim(),
      role: roleInput,
      status: 'Aktif',
      avatar: `https://images.unsplash.com/photo-${1500000000000 + (adminUsers.length * 1234567) % 100000000}?w=120&auto=format&fit=crop&q=80`
    });

    setIsAddModalOpen(false);
  };

  const handleOpenEdit = (admin: AdminUser) => {
    setEditingAdmin(admin);
    setNameInput(admin.name);
    setEmailInput(admin.email);
    setRoleInput(admin.role);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAdmin) return;

    updateAdminUser(editingAdmin.id, {
      name: nameInput.trim(),
      email: emailInput.trim(),
      role: roleInput
    });

    setEditingAdmin(null);
  };

  return (
    <div className="space-y-5">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-neutral-900">Admin Team</h1>
        </div>

        <Button onClick={handleOpenAdd} size="sm" className="gap-1.5">
          <RiAddLine className="w-4 h-4" />
          <span>Add Admin</span>
        </Button>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-neutral-100 p-0.5 rounded-lg text-xs">
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1 rounded-md font-medium transition cursor-pointer ${
              statusFilter === 'all' ? 'bg-white text-neutral-900 shadow-xs font-semibold' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            All ({adminUsers.length})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('Aktif')}
            className={`px-3 py-1 rounded-md font-medium transition cursor-pointer ${
              statusFilter === 'Aktif' ? 'bg-white text-emerald-700 shadow-xs font-semibold' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Active ({adminUsers.filter(a => a.status === 'Aktif').length})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('Nonaktif')}
            className={`px-3 py-1 rounded-md font-medium transition cursor-pointer ${
              statusFilter === 'Nonaktif' ? 'bg-white text-neutral-900 shadow-xs font-semibold' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Inactive ({adminUsers.filter(a => a.status === 'Nonaktif').length})
          </button>
        </div>

        <div className="relative w-full sm:w-60">
          <RiSearchLine className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search admins..."
            className="pl-8 h-8 text-xs"
          />
        </div>
      </div>

      {/* Admin Table */}
      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Administrator</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Submissions</TableHead>
              <TableHead>Last Active</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAdmins.map((admin) => {
              const isSuper = admin.role === 'Super Admin';
              const isActive = admin.status === 'Aktif';

              return (
                <TableRow key={admin.id}>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <img
                        src={admin.avatar}
                        alt={admin.name}
                        className="w-7 h-7 rounded-full object-cover border border-neutral-200"
                      />
                      <div>
                        <p className="font-semibold text-neutral-900 text-xs">{admin.name}</p>
                        <p className="text-[10px] text-neutral-400 font-mono">ID: {admin.id}</p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="font-mono text-neutral-600 text-xs">
                    {admin.email}
                  </TableCell>

                  <TableCell>
                    <Badge variant={isSuper ? 'default' : 'secondary'} className="text-[10px]">
                      {admin.role}
                    </Badge>
                  </TableCell>

                  <TableCell>
                    <Badge variant={isActive ? 'success' : 'secondary'} className="text-[10px]">
                      {isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-xs text-neutral-700 font-medium">
                    {admin.submissionsCount || 0} {admin.submissionsCount === 1 ? 'Item' : 'Items'}
                  </TableCell>

                  <TableCell className="text-xs">
                    {admin.lastActiveAt ? (
                      <div className="flex items-center gap-1.5" title={new Date(admin.lastActiveAt).toLocaleString()}>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        )}
                        <span className="text-neutral-700 font-medium">
                          {formatLastActive(admin.lastActiveAt)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-neutral-400">—</span>
                    )}
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleOpenEdit(admin)}
                        className="h-7 px-2 text-xs"
                      >
                        <RiEditLine className="w-3.5 h-3.5 text-neutral-400 mr-1" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleAdminStatus(admin.id)}
                        className={`h-7 px-2 text-xs ${isActive ? 'text-rose-600 hover:bg-rose-50' : 'text-emerald-600 hover:bg-emerald-50'}`}
                      >
                        {isActive ? 'Deactivate' : 'Activate'}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>

      {/* Add Admin Dialog */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent onClose={() => setIsAddModalOpen(false)}>
          <DialogHeader>
            <DialogTitle className="text-sm font-bold text-neutral-900">Add New Account</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveAdd} className="py-3 space-y-3">
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Full Name</label>
              <Input
                type="text"
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Jessica Chen"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Administrator Email</label>
              <Input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="jessica@referency.design"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-700 mb-1">Role</label>
              <select
                value={roleInput}
                onChange={(e) => setRoleInput(e.target.value as AdminRole)}
                className="w-full h-9 px-3 rounded-lg border border-neutral-200 bg-white text-xs text-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-400"
              >
                <option value="Contributor">Contributor</option>
                <option value="Super Admin">Super Admin</option>
              </select>
            </div>
            <DialogFooter className="pt-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setIsAddModalOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" size="sm">
                Save Account
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Admin Dialog */}
      {editingAdmin && (
        <Dialog open={!!editingAdmin} onOpenChange={(open) => !open && setEditingAdmin(null)}>
          <DialogContent onClose={() => setEditingAdmin(null)}>
            <DialogHeader>
              <DialogTitle className="text-sm font-bold text-neutral-900">Edit Account: {editingAdmin.name}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSaveEdit} className="py-3 space-y-3">
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">Full Name</label>
                <Input
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">Administrator Email</label>
                <Input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1">Role</label>
                <select
                  value={roleInput}
                  onChange={(e) => setRoleInput(e.target.value as AdminRole)}
                  className="w-full h-9 px-3 rounded-lg border border-neutral-200 bg-white text-xs text-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-400"
                >
                  <option value="Contributor">Contributor</option>
                  <option value="Super Admin">Super Admin</option>
                </select>
              </div>
              <DialogFooter className="pt-2">
                <Button type="button" variant="outline" size="sm" onClick={() => setEditingAdmin(null)}>
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  Save Changes
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      )}

    </div>
  );
};