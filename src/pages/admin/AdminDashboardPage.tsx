import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { Card, CardHeader, CardTitle, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { 
  RiBuilding4Line, 
  RiImageLine, 
  RiShieldUserLine, 
  RiGroupLine, 
  RiArrowRightLine, 
  RiAlertLine,
  RiSparklingLine,
  RiPulseLine,
  RiTimeLine,
  RiUserForbidLine
} from '@remixicon/react';

export const AdminDashboardPage: React.FC = () => {
  const { 
    adminSession, 
    switchAdminRole, 
    adminBrands, 
    adminReferences, 
    adminTeam, 
    adminManagedUsers 
  } = useAppStore();

  const isSuperAdmin = adminSession?.role === 'Super Admin';

  // Compute User Retention & Inactivity Metrics
  const userMetrics = useMemo(() => {
    // Reference timestamp based on platform current date: 2026-11-05
    const now = new Date('2026-11-05T02:56:30Z').getTime();
    const totalUsers = adminManagedUsers.length;

    const usersWithStats = adminManagedUsers.map(user => {
      const lastActiveTime = user.lastActiveAt ? new Date(user.lastActiveAt).getTime() : new Date(user.joinedAt).getTime();
      const diffDays = Math.max(0, Math.floor((now - lastActiveTime) / (1000 * 60 * 60 * 24)));
      return {
        ...user,
        diffDays
      };
    });

    // 1. Users active in last 30 days
    const active30dUsers = usersWithStats.filter(u => u.diffDays <= 30);
    const active30dCount = active30dUsers.length;
    const active30dRate = totalUsers > 0 ? ((active30dCount / totalUsers) * 100).toFixed(1) : '0';

    // 2. Users inactive >= 7 days (not returned in 7+ days)
    const inactive7dUsers = usersWithStats.filter(u => u.diffDays >= 7);
    const inactive7dCount = inactive7dUsers.length;
    const inactive7dRate = totalUsers > 0 ? ((inactive7dCount / totalUsers) * 100).toFixed(1) : '0';

    // 3. Users inactive >= 14 days (not returned in 14+ days)
    const inactive14dUsers = usersWithStats.filter(u => u.diffDays >= 14);
    const inactive14dCount = inactive14dUsers.length;
    const inactive14dRate = totalUsers > 0 ? ((inactive14dCount / totalUsers) * 100).toFixed(1) : '0';

    // 4. Users inactive >= 30 days (not returned in 30+ days / dormant)
    const inactive30dUsers = usersWithStats.filter(u => u.diffDays >= 30);
    const inactive30dCount = inactive30dUsers.length;
    const inactive30dRate = totalUsers > 0 ? ((inactive30dCount / totalUsers) * 100).toFixed(1) : '0';

    // Buckets for cohort distribution bar
    const bucketActive = usersWithStats.filter(u => u.diffDays < 7).length;
    const bucket7to13 = usersWithStats.filter(u => u.diffDays >= 7 && u.diffDays < 14).length;
    const bucket14to29 = usersWithStats.filter(u => u.diffDays >= 14 && u.diffDays < 30).length;
    const bucket30plus = usersWithStats.filter(u => u.diffDays >= 30).length;

    return {
      totalUsers,
      active30dCount,
      active30dRate,
      inactive7dCount,
      inactive7dRate,
      inactive7dUsers,
      inactive14dCount,
      inactive14dRate,
      inactive30dCount,
      inactive30dRate,
      bucketActive,
      bucket7to13,
      bucket14to29,
      bucket30plus
    };
  }, [adminManagedUsers]);

  if (!isSuperAdmin) {
    return (
      <Card className="max-w-md mx-auto my-12 text-center p-8">
        <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto mb-3">
          <RiAlertLine className="w-5 h-5" />
        </div>
        <CardTitle className="text-sm font-bold">Super Admin Access Only</CardTitle>
        <p className="text-xs text-neutral-500 mt-1 mb-4">
          This dashboard overview is accessible only to Super Admins.
        </p>
        <div className="flex flex-col sm:flex-row gap-2 justify-center mt-6">
          <Button onClick={() => switchAdminRole('Super Admin')} size="sm">
            Switch to Super Admin
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link to="/internal/brands">Content Management</Link>
          </Button>
        </div>
      </Card>
    );
  }

  const pendingBrandsCount = adminBrands.filter(b => b.status === 'Menunggu Review').length;
  const pendingRefsCount = adminReferences.filter(r => r.status === 'Menunggu Review').length;
  const totalPending = pendingBrandsCount + pendingRefsCount;

  return (
    <div className="space-y-6">
      
      {/* Header & Quick Pending Review Alert */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-neutral-900">Dashboard</h1>
        </div>

        {totalPending > 0 && (
          <Button asChild variant="default" size="sm" className="gap-2 bg-amber-500 text-neutral-950 hover:bg-amber-400 border-0">
            <Link to="/internal/brands?status=in-review">
              <RiSparklingLine className="w-3.5 h-3.5" />
              <span>{totalPending} Pending Review</span>
              <RiArrowRightLine className="w-3.5 h-3.5" />
            </Link>
          </Button>
        )}
      </div>

      {/* 4 High-Level Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Brands */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs font-medium text-neutral-500">Total Brands</CardTitle>
            <RiBuilding4Line className="w-4 h-4 text-neutral-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{adminBrands.length}</div>
          </CardContent>
        </Card>

        {/* Total References */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs font-medium text-neutral-500">Total References</CardTitle>
            <RiImageLine className="w-4 h-4 text-neutral-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{adminReferences.length}</div>
          </CardContent>
        </Card>

        {/* Admin Team */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs font-medium text-neutral-500">Admin Team</CardTitle>
            <RiShieldUserLine className="w-4 h-4 text-neutral-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{adminTeam.length}</div>
          </CardContent>
        </Card>

        {/* Registered Users */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-xs font-medium text-neutral-500">Registered Users</CardTitle>
            <RiGroupLine className="w-4 h-4 text-neutral-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{adminManagedUsers.length}</div>
          </CardContent>
        </Card>

      </div>

      {/* User Retention & Inactivity Section */}
      <div className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-neutral-900 tracking-tight">
              User Inactivity & Retention
            </h2>
          </div>
          <Button variant="outline" size="sm" asChild className="h-7 text-xs text-neutral-700 gap-1.5 self-start sm:self-auto">
            <Link to="/internal/users">
              <span>View All Users</span>
              <RiArrowRightLine className="w-3.5 h-3.5 text-neutral-400" />
            </Link>
          </Button>
        </div>

        {/* 4 Retention Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: 30-Day Active Ratio */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-medium text-neutral-500">Active Users (Last 30 Days)</CardTitle>
              <RiPulseLine className="w-4 h-4 text-neutral-400" />
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-baseline gap-2">
                <div className="text-2xl font-bold text-neutral-900">{userMetrics.active30dRate}%</div>
                <span className="text-xs font-medium text-neutral-500">
                  {userMetrics.active30dCount} of {userMetrics.totalUsers} users
                </span>
              </div>
              {/* Progress Bar */}
              <div className="w-full bg-neutral-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-neutral-900 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${userMetrics.active30dRate}%` }} 
                />
              </div>
              <p className="text-[10px] text-neutral-400">
                Active in the last 30 days vs total registered
              </p>
            </CardContent>
          </Card>

          {/* Card 2: Inactive >= 7 Days */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-medium text-neutral-500">Inactive &gt; 7 Days</CardTitle>
              <RiTimeLine className="w-4 h-4 text-neutral-400" />
            </CardHeader>
            <CardContent className="space-y-1">
              <div className="flex items-baseline gap-2">
                <div className="text-2xl font-bold text-neutral-900">{userMetrics.inactive7dCount}</div>
                <span className="text-xs font-medium text-neutral-500">
                  {userMetrics.inactive7dRate}% of users
                </span>
              </div>
              <p className="text-[10px] text-neutral-400">
                Haven't returned in the last 7+ days
              </p>
            </CardContent>
          </Card>

          {/* Card 3: Inactive >= 14 Days */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-medium text-neutral-500">Inactive &gt; 14 Days</CardTitle>
              <RiUserForbidLine className="w-4 h-4 text-neutral-400" />
            </CardHeader>
            <CardContent className="space-y-1">
              <div className="flex items-baseline gap-2">
                <div className="text-2xl font-bold text-neutral-900">{userMetrics.inactive14dCount}</div>
                <span className="text-xs font-medium text-neutral-500">
                  {userMetrics.inactive14dRate}% of users
                </span>
              </div>
              <p className="text-[10px] text-neutral-400">
                Haven't returned in the last 14+ days
              </p>
            </CardContent>
          </Card>

          {/* Card 4: Inactive >= 30 Days (Dormant) */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-xs font-medium text-neutral-500">Inactive &gt; 30 Days</CardTitle>
              <RiAlertLine className="w-4 h-4 text-neutral-400" />
            </CardHeader>
            <CardContent className="space-y-1">
              <div className="flex items-baseline gap-2">
                <div className="text-2xl font-bold text-neutral-900">{userMetrics.inactive30dCount}</div>
                <span className="text-xs font-medium text-neutral-500">
                  {userMetrics.inactive30dRate}% of users
                </span>
              </div>
              <p className="text-[10px] text-neutral-400">
                Dormant accounts / Churn risk
              </p>
            </CardContent>
          </Card>

        </div>

        {/* Cohort Stack Bar */}
        <Card className="overflow-hidden">
          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-xs font-bold text-neutral-900">User Inactivity Distribution</span>
              <span className="text-[11px] text-neutral-400 font-medium">Total: {userMetrics.totalUsers} Registered Users</span>
            </div>

            {/* Visual Stacked Bar */}
            <div className="w-full h-3 rounded-full overflow-hidden flex bg-neutral-100">
              <div 
                style={{ width: `${(userMetrics.bucketActive / userMetrics.totalUsers) * 100}%` }}
                className="bg-emerald-500 h-full transition-all" 
                title={`Active (< 7d): ${userMetrics.bucketActive} users`}
              />
              <div 
                style={{ width: `${(userMetrics.bucket7to13 / userMetrics.totalUsers) * 100}%` }}
                className="bg-amber-400 h-full transition-all" 
                title={`Inactive 7-13d: ${userMetrics.bucket7to13} users`}
              />
              <div 
                style={{ width: `${(userMetrics.bucket14to29 / userMetrics.totalUsers) * 100}%` }}
                className="bg-orange-500 h-full transition-all" 
                title={`Inactive 14-29d: ${userMetrics.bucket14to29} users`}
              />
              <div 
                style={{ width: `${(userMetrics.bucket30plus / userMetrics.totalUsers) * 100}%` }}
                className="bg-rose-500 h-full transition-all" 
                title={`Inactive > 30d: ${userMetrics.bucket30plus} users`}
              />
            </div>

            {/* Legend */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] pt-1">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                <span className="text-neutral-700">Active &lt; 7d: <strong>{userMetrics.bucketActive}</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0" />
                <span className="text-neutral-700">Inactive 7–13d: <strong>{userMetrics.bucket7to13}</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shrink-0" />
                <span className="text-neutral-700">Inactive 14–29d: <strong>{userMetrics.bucket14to29}</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0" />
                <span className="text-neutral-700">Inactive 30d+: <strong>{userMetrics.bucket30plus}</strong></span>
              </div>
            </div>
          </div>
        </Card>

      </div>

    </div>
  );
};
