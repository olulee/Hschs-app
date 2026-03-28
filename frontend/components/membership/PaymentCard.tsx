import React from 'react';
import { Payment } from '@/types';
import { formatDate, formatCurrency } from '@/lib/utils';
import { StatusBadge } from '@/components/ui/Badge';
import { CreditCard, Calendar, Hash } from 'lucide-react';

interface PaymentCardProps {
  payment: Payment;
}

export function PaymentCard({ payment }: PaymentCardProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4 shadow-sm hover:border-slate-200 transition">
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
          <CreditCard className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800">
            {payment.membership?.plan?.name || 'Membership Payment'}
          </p>
          <div className="mt-0.5 flex items-center gap-3 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Hash className="h-3 w-3" />
              {payment.payment_reference.slice(0, 12)}...
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {payment.paid_at ? formatDate(payment.paid_at) : formatDate(payment.created_at)}
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <StatusBadge status={payment.payment_status} />
        <p className="text-sm font-bold text-slate-900">
          {formatCurrency(payment.amount, payment.currency)}
        </p>
      </div>
    </div>
  );
}

