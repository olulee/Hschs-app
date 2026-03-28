'use client';
import React, { useEffect, useState } from 'react';
import { MemberLayout } from '@/components/layout/Layouts';
import { paymentApi } from '@/lib/api';
import { Payment } from '@/types';
import { PaymentCard } from '@/components/membership/PaymentCard';
import { LoadingSpinner, EmptyState } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { CreditCard } from 'lucide-react';

export default function PaymentHistoryPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    paymentApi.getMyPayments()
      .then(({ data }) => setPayments(data.payments || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <MemberLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-900">Payment History</h1>
            <p className="mt-1 text-slate-500">All your membership payment records</p>
          </div>
          <Link href="/membership/pay">
            <Button size="sm" icon={<CreditCard className="h-4 w-4" />}>Pay Dues</Button>
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : payments.length === 0 ? (
          <EmptyState
            title="No payment records"
            description="You haven't made any membership payments yet."
            action={
              <Link href="/membership/pay">
                <Button>Pay Membership Dues</Button>
              </Link>
            }
          />
        ) : (
          <div className="space-y-3">
            {payments.map((payment) => (
              <PaymentCard key={payment.id} payment={payment} />
            ))}
          </div>
        )}
      </div>
    </MemberLayout>
  );
}

