'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { cn, getInitials, generateAvatarUrl } from '@/lib/utils';
import { Menu, X, GraduationCap, LogOut, User, LayoutDashboard, Users, CreditCard, Settings, ChevronDown } from 'lucide-react';
import Image from 'next/image';

const memberLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/directory', label: 'Directory', icon: Users },
  { href: '/membership/pay', label: 'Membership', icon: CreditCard },
  { href: '/profile', label: 'Profile', icon: User },
];

const adminLinks = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/members', label: 'Members', icon: Users },
  { href: '/admin/payments', label: 'Payments', icon: CreditCard },
  { href: '/admin/plans', label: 'Plans', icon: Settings },
];

export function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const links = user?.role === 'ADMIN' ? adminLinks : memberLinks;
  const avatarSrc = user?.profile?.profile_image_url || generateAvatarUrl(user?.full_name || 'User');

  return (
    <nav className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href={user ? (user.role === 'ADMIN' ? '/admin' : '/dashboard') : '/'} className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700 shadow-sm">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <span className="font-display text-xl font-semibold text-slate-900">
              Alumni<span className="text-brand-700">Connect</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          {user && (
            <div className="hidden md:flex items-center gap-1">
              {links.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-all',
                    pathname === href || pathname.startsWith(href + '/')
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              ))}
            </div>
          )}

          {/* Public Nav */}
          {!user && (
            <div className="hidden md:flex items-center gap-4">
              <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-slate-900">About</Link>
              <Link href="/membership" className="text-sm font-medium text-slate-600 hover:text-slate-900">Membership</Link>
              <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-slate-900">Sign In</Link>
              <Link href="/register" className="btn-primary text-sm px-4 py-2">Join Now</Link>
            </div>
          )}

          {/* User Menu */}
          {user && (
            <div className="relative hidden md:block">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 transition"
              >
                <div className="h-7 w-7 overflow-hidden rounded-full">
                  <Image src={avatarSrc} alt={user.full_name} width={28} height={28} className="h-full w-full object-cover" />
                </div>
                <span className="max-w-[120px] truncate">{user.full_name.split(' ')[0]}</span>
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>

              {userMenuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                  <div className="absolute right-0 z-20 mt-2 w-52 rounded-xl border border-slate-100 bg-white shadow-lg overflow-hidden">
                    <div className="px-4 py-3 border-b border-slate-50">
                      <p className="text-sm font-semibold text-slate-800 truncate">{user.full_name}</p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    </div>
                    <Link href="/profile" onClick={() => setUserMenuOpen(false)} className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
                      <User className="h-4 w-4 text-slate-400" /> Profile
                    </Link>
                    <button onClick={() => { setUserMenuOpen(false); logout(); }} className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50">
                      <LogOut className="h-4 w-4" /> Sign out
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Mobile Toggle */}
          <button
            className="md:hidden rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-3 space-y-1">
          {user
            ? links.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium',
                    pathname === href ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50'
                  )}
                >
                  <Icon className="h-4 w-4" />{label}
                </Link>
              ))
            : (
              <>
                <Link href="/login" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg">Sign In</Link>
                <Link href="/register" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 text-sm font-medium text-brand-700 hover:bg-brand-50 rounded-lg">Join Now</Link>
              </>
            )}
          {user && (
            <button onClick={logout} className="flex w-full items-center gap-2 px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          )}
        </div>
      )}
    </nav>
  );
}

