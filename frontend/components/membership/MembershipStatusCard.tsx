'use client';
import React from 'react';
import Link from 'next/link';
import { Membership } from '@/types';
import { formatDate, formatCurrency, isMembershipActive } from '@/lib/utils';
import { MemberBadge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Calendar, CreditCard, RefreshCw, ShieldCheck } from 'lucide-react';

interface MembershipStatusCardProps {
  membership?: Membership | null;
}

export function MembershipStatusCard({ membership }: MembershipStatusCardProps) {
  const isActive = membership?.status === 'ACTIVE' && isMembershipActive(membership?.expiry_date);

  if (!membership) {
    return (
      <Card className="border-dashed border-2 border-slate-200 bg-slate-50/50 text-center">
        <div className="py-4">
          <ShieldCheck className="mx-auto h-12 w-12 text-slate-300 mb-3" />
          <h3 className="text-base font-semibold text-slate-700">No Membership Yet</h3>
          <p className="mt-1 text-sm text-slate-500">Get access to exclusive alumni benefits by joining today.</p>
          <div className="mt-4">
            <Link href="/membership/pay">
              <Button size="sm">Pay Membership Dues</Button>
            </Link>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-slate-500">Membership Status</p>
          <h3 className="mt-1 text-lg font-semibold text-slate-800 font-display">
            {membership.plan?.name || 'Standard Plan'}
          </h3>
        </div>
        <MemberBadge status={membership.status} label={membership.badge_label || undefined} />
      </div>

      <div className="space-y-3">
        {membership.plan?.amount && (
          <div className="flex items-center gap-3 text-sm">
            <CreditCard className="h-4 w-4 text-slate-400 shrink-0" />
            <span className="text-slate-600">
              {formatCurrency(membership.plan.amount)} / {membership.plan.duration_in_months} month(s)
            </span>
          </div>
        )}
        {membership.start_date && (
          <div className="flex items-center gap-3 text-sm">
            <Calendar className="h-4 w-4 text-slate-400 shrink-0" />
            <span className="text-slate-600">
              Started {formatDate(membership.start_date)}
            </span>
          </div>
        )}
        {membership.expiry_date && (
          <div className="flex items-center gap-3 text-sm">
            <Calendar className="h-4 w-4 text-slate-400 shrink-0" />
            <span className={isActive ? 'text-slate-600' : 'text-red-600 font-medium'}>
              {isActive ? 'Expires' : 'Expired'} {formatDate(membership.expiry_date)}
            </span>
          </div>
        )}
      </div>

      {!isActive && (
        <div className="mt-4 pt-4 border-t border-slate-100">
          <Link href="/membership/pay">
            <Button size="sm" className="w-full" icon={<RefreshCw className="h-4 w-4" />}>
              Renew Membership
            </Button>
          </Link>
        </div>
      )}

      {isActive && (
        <div className="mt-4 pt-4 border-t border-slate-100">
          <Link href="/membership/history">
            <Button variant="secondary" size="sm" className="w-full">
              View Payment History
            </Button>
          </Link>
        </div>
      )}
    </Card>
  );
}

