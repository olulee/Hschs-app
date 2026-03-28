'use client';
import React, { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/layout/Layouts';
import { adminApi } from '@/lib/api';
import { AdminStats, Payment } from '@/types';
import { AdminStatsGrid } from '@/components/admin/AdminStatsCard';
import { LoadingSpinner, Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/Badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getStats()
      .then(({ data }) => setStats(data.stats))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <AdminLayout><LoadingSpinner /></AdminLayout>;
  if (!stats) return <AdminLayout><p className="text-center py-20 text-slate-500">Failed to load stats.</p></AdminLayout>;

  return (
    <AdminLayout>
      <div className="space-y-8 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="mt-1 text-slate-500">Overview of your alumni network</p>
          </div>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 border border-brand-200">
            Admin Panel
          </span>
        </div>

        <AdminStatsGrid stats={stats} />

        {/* Recent Payments */}
        <Card>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-xl font-semibold text-slate-800">Recent Payments</h2>
            <Link href="/admin/payments" className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700">
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="pb-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">Member</th>
                  <th className="pb-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">Plan</th>
                  <th className="pb-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">Amount</th>
                  <th className="pb-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">Date</th>
                  <th className="pb-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {stats.recentPayments.map((p: Payment & { user?: any }) => (
                  <tr key={p.id} className="hover:bg-slate-50 transition">
                    <td className="py-3">
                      <div>
                        <p className="font-medium text-slate-800">{p.user?.full_name || '—'}</p>
                        <p className="text-xs text-slate-500">{p.user?.email}</p>
                      </div>
                    </td>
                    <td className="py-3 text-slate-600">{p.membership?.plan?.name || '—'}</td>
                    <td className="py-3 font-semibold text-slate-800">{formatCurrency(p.amount, p.currency)}</td>
                    <td className="py-3 text-slate-500">{p.paid_at ? formatDate(p.paid_at) : '—'}</td>
                    <td className="py-3"><StatusBadge status={p.payment_status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {stats.recentPayments.length === 0 && (
              <p className="text-center py-8 text-sm text-slate-500">No payments yet.</p>
            )}
          </div>
        </Card>

        {/* Quick Links */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { href: '/admin/members', label: 'Manage Members', desc: 'View, search, and update member status' },
            { href: '/admin/payments', label: 'All Payments', desc: 'View all payment records and approve manual payments' },
            { href: '/admin/plans', label: 'Manage Plans', desc: 'Create and manage membership plans' },
          ].map(({ href, label, desc }) => (
            <Link key={href} href={href} className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm hover:border-brand-200 hover:shadow-md transition group">
              <h3 className="font-semibold text-slate-800 group-hover:text-brand-700 transition">{label}</h3>
              <p className="mt-1 text-xs text-slate-500">{desc}</p>
              <ArrowRight className="mt-3 h-4 w-4 text-slate-300 group-hover:text-brand-500 transition" />
            </Link>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}

