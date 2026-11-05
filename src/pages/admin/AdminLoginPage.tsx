import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { Card, CardHeader, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { BrandLogo } from '../../components/BrandLogo';
import { 
  RiArrowLeftLine, 
  RiLockLine, 
  RiMailLine 
} from '@remixicon/react';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { adminSession, loginAdmin, adminTeam } = useAppStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (adminSession) {
      navigate('/internal', { replace: true });
    }
  }, [adminSession, navigate]);

  const handleFormLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();
    const matched = adminTeam.find(
      u => u.email.toLowerCase() === trimmedEmail
    );
    if (matched) {
      loginAdmin(matched.role, matched);
    } else {
      loginAdmin('Super Admin');
    }
    navigate('/internal');
  };

  return (
    <div className="min-h-screen bg-neutral-50/70 text-neutral-900 flex flex-col justify-between p-4 sm:p-6 font-sans antialiased">
      
      {/* Top Header */}
      <div className="max-w-md w-full mx-auto flex items-center justify-between">
        <Button variant="ghost" size="sm" asChild className="h-8 px-2 text-xs text-neutral-500 hover:text-neutral-900">
          <Link to="/discover" className="gap-1.5">
            <RiArrowLeftLine className="w-4 h-4" />
            <span>Back to Public Site</span>
          </Link>
        </Button>
      </div>

      {/* Main Login Card */}
      <Card className="max-w-md w-full mx-auto my-auto shadow-sm">
        <CardHeader className="pb-4 pt-6 px-6 border-b border-neutral-100 flex flex-row items-center justify-between">
          <BrandLogo colored className="h-auto w-[115px]" />
          <Badge variant="secondary" className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5">
            INTERNAL
          </Badge>
        </CardHeader>

        <CardContent className="pt-6 pb-6 px-6 space-y-4">
          <form onSubmit={handleFormLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-700">Email</label>
              <div className="relative">
                <RiMailLine className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@referency.design"
                  className="pl-8 h-9 text-xs"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-neutral-700">Password</label>
              <div className="relative">
                <RiLockLine className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pl-8 h-9 text-xs"
                  required
                />
              </div>
            </div>

            <Button type="submit" className="w-full h-9 text-xs font-semibold mt-2">
              Sign In
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Empty Spacer to preserve vertical centering */}
      <div className="h-8" />

    </div>
  );
};
