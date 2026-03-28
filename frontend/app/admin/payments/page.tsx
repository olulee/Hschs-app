'use client';
import React, { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/layout/Layouts';
import { adminApi, membershipApi } from '@/lib/api';
import { Payment, MembershipPlan } from '@/types';
import { LoadingSpinner, EmptyState, Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input, Select } from '@/components/ui/Input';
import { formatCurrency, formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { Plus } from 'lucide-react';

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [manualModal, setManualModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, reset } = useForm<{ user_id: string; plan_id: string; reference?: string }>();

  useEffect(() => {
    Promise.all([adminApi.getAllPayments(), membershipApi.getPlans()])
      .then(([payRes, planRes]) => {
        setPayments(payRes.data.payments || []);
        setPlans(planRes.data.plans || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleManualPayment = async (data: any) => {
    setSubmitting(true);
    try {
      await adminApi.approveManualPayment(data);
      toast.success('Manual payment approved and membership activated!');
      setManualModal(false);
      reset();
      const { data: newData } = await adminApi.getAllPayments();
      setPayments(newData.payments || []);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Failed to approve payment');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-900">Payments</h1>
            <p className="mt-1 text-slate-500">{payments.length} payment records</p>
          </div>
          <Button onClick={() => setManualModal(true)} icon={<Plus className="h-4 w-4" />}>
            Approve Manual Payment
          </Button>
        </div>

        <Card padding={false}>
          {loading ? <div className="p-6"><LoadingSpinner /></div> : payments.length === 0 ? (
            <div className="p-6"><EmptyState title="No payments yet" description="Payments will appear here once members start paying." /></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50">
                    {['Member', 'Plan', 'Amount', 'Provider', 'Reference', 'Date', 'Status'].map((h) => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {payments.map((p: any) => (
                    <tr key={p.id} className="hover:bg-slate-50 transition">
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium text-slate-800">{p.user?.full_name || '—'}</p>
                          <p className="text-xs text-slate-500">{p.user?.email}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{p.membership?.plan?.name || '—'}</td>
                      <td className="px-4 py-3 font-semibold text-slate-800">{formatCurrency(p.amount, p.currency)}</td>
                      <td className="px-4 py-3">
                        <span className="capitalize text-slate-600">{p.payment_provider}</span>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-500">{p.payment_reference.slice(0, 14)}...</td>
                      <td className="px-4 py-3 text-slate-500">{p.paid_at ? formatDate(p.paid_at) : formatDate(p.created_at)}</td>
                      <td className="px-4 py-3"><StatusBadge status={p.payment_status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>

      {/* Manual Payment Modal */}
      <Modal open={manualModal} onClose={() => setManualModal(false)} title="Approve Manual Payment">
        <form onSubmit={handleSubmit(handleManualPayment)} className="space-y-4">
          <Input label="Member User ID" placeholder="User ID from database" required {...register('user_id', { required: true })} />
          <Select
            label="Membership Plan"
            options={plans.map((p) => ({ value: p.id, label: `${p.name} — ${formatCurrency(p.amount)}` }))}
            placeholder="Select a plan"
            required
            {...register('plan_id', { required: true })}
          />
          <Input label="Payment Reference (optional)" placeholder="e.g. Bank transfer ref" {...register('reference')} />
          <p className="text-xs text-slate-500 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            This will immediately activate the membership and create a payment record.
          </p>
          <div className="flex gap-3 justify-end">
            <Button type="button" variant="secondary" onClick={() => setManualModal(false)}>Cancel</Button>
            <Button type="submit" loading={submitting}>Approve Payment</Button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
}

