import React, { useState, useMemo } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { ManagedUser } from '../../types';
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
  RiSearchLine, 
  RiBookmarkLine, 
  RiFolderLine, 
  RiShieldUserLine 
} from '@remixicon/react';

export const AdminUsersPage: React.FC = () => {
  const { adminSession, switchAdminRole, adminManagedUsers: managedUsers, toggleUserStatus } = useAppStore();

  const isSuperAdmin = adminSession?.role === 'Super Admin';

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Aktif' | 'Nonaktif'>('all');
  const [selectedUserDetail, setSelectedUserDetail] = useState<ManagedUser | null>(null);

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

  // Filtered users
  const filteredUsers = useMemo(() => {
    return managedUsers.filter(u => {
      if (statusFilter !== 'all' && u.status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase().trim();
        return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.handle.toLowerCase().includes(q);
      }
      return true;
    });
  }, [managedUsers, statusFilter, search]);

  if (!isSuperAdmin) {
    return (
      <Card className="max-w-md mx-auto my-12 p-8 text-center">
        <RiShieldUserLine className="w-8 h-8 text-amber-500 mx-auto mb-2" />
        <CardTitle className="text-sm font-bold">Super Admin Access Only</CardTitle>
        <p className="text-xs text-neutral-500 mt-1 mb-4">
          Public user management is restricted to Super Admin.
        </p>
        <Button onClick={() => switchAdminRole('Super Admin')} size="sm">
          Switch to Super Admin
        </Button>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-neutral-900">Public Users</h1>
        </div>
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
            All ({managedUsers.length})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('Aktif')}
            className={`px-3 py-1 rounded-md font-medium transition cursor-pointer ${
              statusFilter === 'Aktif' ? 'bg-white text-emerald-700 shadow-xs font-semibold' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Active ({managedUsers.filter(u => u.status === 'Aktif').length})
          </button>
          <button
            type="button"
            onClick={() => setStatusFilter('Nonaktif')}
            className={`px-3 py-1 rounded-md font-medium transition cursor-pointer ${
              statusFilter === 'Nonaktif' ? 'bg-white text-neutral-900 shadow-xs font-semibold' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            Inactive ({managedUsers.filter(u => u.status === 'Nonaktif').length})
          </button>
        </div>

        <div className="relative w-full sm:w-60">
          <RiSearchLine className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className="pl-8 h-8 text-xs"
          />
        </div>
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Last Active</TableHead>
              <TableHead>Activity</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((user) => {
              const isActive = user.status === 'Aktif';

              return (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-7 h-7 rounded-full object-cover border border-neutral-200"
                      />
                      <div>
                        <p className="font-semibold text-neutral-900 text-xs">{user.name}</p>
                        <p className="text-[10px] text-neutral-400 font-mono">{user.handle}</p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell className="font-mono text-neutral-600 text-xs">
                    {user.email}
                  </TableCell>

                  <TableCell className="text-neutral-500 text-xs">
                    {new Date(user.joinedAt).toLocaleDateString('en-US', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </TableCell>

                  {/* Last Active Data Column */}
                  <TableCell className="text-xs">
                    {user.lastActiveAt ? (
                      <div className="flex items-center gap-1.5" title={new Date(user.lastActiveAt).toLocaleString()}>
                        {user.status === 'Aktif' && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        )}
                        <span className="text-neutral-700 font-medium">
                          {formatLastActive(user.lastActiveAt)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-neutral-400">—</span>
                    )}
                  </TableCell>

                  <TableCell>
                    <div className="flex items-center gap-2.5 text-[11px] text-neutral-600">
                      <span className="flex items-center gap-1">
                        <RiFolderLine className="w-3 h-3 text-neutral-400" />
                        <span>{user.collectionsCount}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <RiBookmarkLine className="w-3 h-3 text-neutral-400" />
                        <span>{user.bookmarksCount}</span>
                      </span>
                    </div>
                  </TableCell>

                  <TableCell>
                    <Badge variant={isActive ? 'success' : 'secondary'} className="text-[10px]">
                      {isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedUserDetail(user)}
                        className="h-7 px-2 text-xs"
                      >
                        Detail
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleUserStatus(user.id)}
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

      {/* User Detail Dialog */}
      {selectedUserDetail && (
        <Dialog open={!!selectedUserDetail} onOpenChange={(open) => !open && setSelectedUserDetail(null)}>
          <DialogContent onClose={() => setSelectedUserDetail(null)}>
            <DialogHeader>
              <DialogTitle className="text-sm font-bold text-neutral-900">User Details</DialogTitle>
            </DialogHeader>
            <div className="py-3 space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={selectedUserDetail.avatar}
                  alt={selectedUserDetail.name}
                  className="w-12 h-12 rounded-full object-cover border border-neutral-200"
                />
                <div>
                  <h4 className="font-bold text-neutral-900 text-xs sm:text-sm">{selectedUserDetail.name}</h4>
                  <p className="text-[11px] text-neutral-400 font-mono">{selectedUserDetail.handle}</p>
                  <Badge variant={selectedUserDetail.status === 'Aktif' ? 'success' : 'secondary'} className="mt-1 text-[10px]">
                    {selectedUserDetail.status === 'Aktif' ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-neutral-50 border border-neutral-200 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-[10px] text-neutral-400 block">Email</span>
                  <span className="font-mono text-neutral-800 break-all">{selectedUserDetail.email}</span>
                </div>
                <div>
                  <span className="text-[10px] text-neutral-400 block">Joined</span>
                  <span className="text-neutral-800">
                    {new Date(selectedUserDetail.joinedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-neutral-400 block">Last Active</span>
                  <span className="text-neutral-800 font-medium">
                    {selectedUserDetail.lastActiveAt 
                      ? `${formatLastActive(selectedUserDetail.lastActiveAt)} (${new Date(selectedUserDetail.lastActiveAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })})` 
                      : '—'}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-neutral-400 block">Status</span>
                  <span className="text-neutral-800 font-medium">
                    {selectedUserDetail.status === 'Aktif' ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-neutral-400 block">Saved Collections</span>
                  <span className="font-bold text-neutral-900">{selectedUserDetail.collectionsCount}</span>
                </div>
                <div>
                  <span className="text-[10px] text-neutral-400 block">Bookmarked Designs</span>
                  <span className="font-bold text-neutral-900">{selectedUserDetail.bookmarksCount}</span>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button size="sm" onClick={() => setSelectedUserDetail(null)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

    </div>
  );
};