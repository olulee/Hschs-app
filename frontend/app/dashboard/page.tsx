'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MemberLayout } from '@/components/layout/Layouts';
import { useAuth } from '@/lib/auth-context';
import { membershipApi, profileApi } from '@/lib/api';
import { Membership, AlumniProfile } from '@/types';
import { MembershipStatusCard } from '@/components/membership/MembershipStatusCard';
import { LoadingSpinner, Card } from '@/components/ui/Card';
import { MemberBadge } from '@/components/ui/Badge';
import { generateAvatarUrl, formatDate } from '@/lib/utils';
import { ArrowRight, Users, CreditCard, UserCircle, Bell } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [membership, setMembership] = useState<Membership | null>(null);
  const [recentMembers, setRecentMembers] = useState<AlumniProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [memRes, membersRes] = await Promise.all([
          membershipApi.getMyMembership(),
          profileApi.getMembers({ limit: 4, page: 1 }),
        ]);
        setMembership(memRes.data.membership);
        setRecentMembers(membersRes.data.members || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (!user) return null;

  const quickLinks = [
    { href: '/profile', label: 'Edit Profile', icon: UserCircle, desc: 'Update your information', color: 'bg-brand-50 text-brand-700' },
    { href: '/directory', label: 'Browse Directory', icon: Users, desc: 'Find fellow alumni', color: 'bg-purple-50 text-purple-700' },
    { href: '/membership/pay', label: 'Pay Dues', icon: CreditCard, desc: 'Renew membership', color: 'bg-emerald-50 text-emerald-700' },
    { href: '/membership/history', label: 'Payment History', icon: Bell, desc: 'View past payments', color: 'bg-amber-50 text-amber-700' },
  ];

  return (
    <MemberLayout>
      {loading ? <LoadingSpinner /> : (
        <div className="space-y-8 animate-fade-in">
          {/* Welcome Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-brand-700 to-brand-600 p-6 sm:p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-brand-200 text-sm font-medium">Welcome back,</p>
                <h1 className="font-display text-3xl font-bold mt-1">{user.full_name.split(' ')[0]} 👋</h1>
                <p className="text-brand-100 text-sm mt-2">
                  {membership?.status === 'ACTIVE'
                    ? `Your membership is active until ${formatDate(membership.expiry_date!)}`
                    : 'Complete your membership to unlock all benefits.'}
                </p>
                {membership?.status === 'ACTIVE' && (
                  <div className="mt-3">
                    <MemberBadge status="ACTIVE" label={membership.badge_label || 'Active Member'} size="sm" className="border-white/30 bg-white/20 text-white" />
                  </div>
                )}
              </div>
              <div className="hidden sm:block">
                <div className="h-20 w-20 overflow-hidden rounded-2xl border-4 border-white/30 shadow-lg">
                  <Image
                    src={user.profile?.profile_image_url || generateAvatarUrl(user.full_name)}
                    alt={user.full_name}
                    width={80} height={80}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Left: Quick Links */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-slate-800 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {quickLinks.map(({ href, label, icon: Icon, desc, color }) => (
                    <Link
                      key={href}
                      href={href}
                      className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-4 shadow-sm hover:border-brand-200 hover:shadow-md transition-all group"
                    >
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color} shrink-0`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800 group-hover:text-brand-700 transition">{label}</p>
                        <p className="text-xs text-slate-500">{desc}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-brand-500 transition ml-auto shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* Recent Alumni */}
              {recentMembers.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display text-xl font-semibold text-slate-800">Recent Alumni</h2>
                    <Link href="/directory" className="text-sm font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1">
                      View All <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="space-y-2">
                    {recentMembers.map((profile) => (
                      <Link
                        key={profile.id}
                        href={`/directory/${profile.user_id}`}
                        className="flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-3 shadow-sm hover:border-brand-200 transition group"
                      >
                        <div className="h-10 w-10 overflow-hidden rounded-full shrink-0">
                          <Image
                            src={profile.profile_image_url || generateAvatarUrl(profile.user?.full_name || 'A')}
                            alt={profile.user?.full_name || ''}
                            width={40} height={40}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-800 truncate group-hover:text-brand-700 transition">
                            {profile.user?.full_name}
                          </p>
                          <p className="text-xs text-slate-500 truncate">
                            {profile.occupation || 'Alumni'}{profile.graduation_year ? ` · Class of ${profile.graduation_year}` : ''}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-slate-300 ml-auto shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Membership */}
            <div className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-slate-800">Membership</h2>
              <MembershipStatusCard membership={membership} />

              {/* Profile Completion */}
              <Card>
                <h3 className="text-sm font-semibold text-slate-700 mb-3">Profile Completion</h3>
                {(() => {
                  const p = user.profile;
                  const fields = [
                    { label: 'Name', done: !!user.full_name },
                    { label: 'Department', done: !!p?.department },
                    { label: 'Occupation', done: !!p?.occupation },
                    { label: 'Location', done: !!p?.country },
                    { label: 'Bio', done: !!p?.bio },
                    { label: 'Photo', done: !!p?.profile_image_url },
                  ];
                  const done = fields.filter((f) => f.done).length;
                  const pct = Math.round((done / fields.length) * 100);
                  return (
                    <>
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="text-slate-500">{done} of {fields.length} completed</span>
                        <span className="font-semibold text-brand-700">{pct}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full bg-brand-600 rounded-full transition-all" style={{ width: `${pct}%` }} />
                      </div>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {fields.map((f) => (
                          <span key={f.label} className={`text-xs px-2 py-0.5 rounded-full font-medium ${f.done ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                            {f.done ? '✓' : '○'} {f.label}
                          </span>
                        ))}
                      </div>
                      {pct < 100 && (
                        <Link href="/profile" className="mt-3 block text-center rounded-lg border border-brand-200 bg-brand-50 py-2 text-xs font-semibold text-brand-700 hover:bg-brand-100 transition">
                          Complete Profile
                        </Link>
                      )}
                    </>
                  );
                })()}
              </Card>
            </div>
          </div>
        </div>
      )}
    </MemberLayout>
  );
}

