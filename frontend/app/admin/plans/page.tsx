'use client';
import React, { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/layout/Layouts';
import { adminApi } from '@/lib/api';
import { MembershipPlan } from '@/types';
import { LoadingSpinner, EmptyState, Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { formatCurrency } from '@/lib/utils';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, ShieldCheck, Clock, Tag } from 'lucide-react';

const schema = z.object({
  name: z.string().min(2, 'Plan name required'),
  amount: z.string().refine((v) => !isNaN(Number(v)) && Number(v) > 0, 'Enter a valid amount'),
  duration_in_months: z.string().refine((v) => !isNaN(Number(v)) && Number(v) > 0, 'Enter a valid duration'),
  badge_label: z.string().min(2, 'Badge label required'),
});

type FormData = z.infer<typeof schema>;

export default function AdminPlansPage() {
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [createModal, setCreateModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const fetchPlans = async () => {
    try {
      const { data } = await adminApi.getPlans();
      setPlans(data.plans || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPlans(); }, []);

  const handleCreate = async (data: FormData) => {
    setSubmitting(true);
    try {
      await adminApi.createPlan(data);
      toast.success('Membership plan created!');
      setCreateModal(false);
      reset();
      fetchPlans();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Failed to create plan');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-900">Membership Plans</h1>
            <p className="mt-1 text-slate-500">Configure the plans members can subscribe to</p>
          </div>
          <Button onClick={() => setCreateModal(true)} icon={<Plus className="h-4 w-4" />}>
            New Plan
          </Button>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : plans.length === 0 ? (
          <EmptyState
            title="No plans yet"
            description="Create your first membership plan to allow members to pay dues."
            action={<Button onClick={() => setCreateModal(true)}>Create Plan</Button>}
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => (
              <Card key={plan.id} className="flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900">{plan.name}</h3>
                    <p className="mt-1 text-3xl font-bold text-brand-700 font-display">
                      {formatCurrency(plan.amount)}
                    </p>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold border ${
                    plan.is_active
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-gray-50 text-gray-600 border-gray-200'
                  }`}>
                    {plan.is_active ? '● Active' : '○ Inactive'}
                  </span>
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Clock className="h-4 w-4 text-slate-400" />
                    <span>{plan.duration_in_months} month{plan.duration_in_months > 1 ? 's' : ''} duration</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <ShieldCheck className="h-4 w-4 text-slate-400" />
                    <span>Badge: <span className="font-medium text-slate-800">{plan.badge_label}</span></span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Tag className="h-4 w-4 text-slate-400" />
                    <span className="font-mono text-xs text-slate-400">{plan.id.slice(0, 16)}...</span>
                  </div>
                </div>

                <div className="mt-auto pt-3 border-t border-slate-100 flex gap-2">
                  <Button variant="secondary" size="sm" className="flex-1">Edit</Button>
                  <Button variant={plan.is_active ? 'danger' : 'primary'} size="sm" className="flex-1">
                    {plan.is_active ? 'Deactivate' : 'Activate'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Create Plan Modal */}
      <Modal open={createModal} onClose={() => { setCreateModal(false); reset(); }} title="Create Membership Plan">
        <form onSubmit={handleSubmit(handleCreate)} className="space-y-4">
          <Input
            label="Plan Name"
            placeholder="e.g. Annual Membership"
            error={errors.name?.message}
            required
            {...register('name')}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Amount (₦)"
              type="number"
              placeholder="e.g. 5000"
              error={errors.amount?.message}
              required
              {...register('amount')}
            />
            <Input
              label="Duration (months)"
              type="number"
              placeholder="e.g. 12"
              error={errors.duration_in_months?.message}
              required
              {...register('duration_in_months')}
            />
          </div>
          <Input
            label="Badge Label"
            placeholder="e.g. Active Member"
            error={errors.badge_label?.message}
            required
            {...register('badge_label')}
          />
          <div className="rounded-lg bg-brand-50 border border-brand-100 px-3 py-2.5 text-xs text-brand-700">
            Members who pay this plan will receive an <strong>{'{badge_label}'}</strong> badge displayed on their profile and in the directory.
          </div>
          <div className="flex gap-3 justify-end">
            <Button type="button" variant="secondary" onClick={() => { setCreateModal(false); reset(); }}>Cancel</Button>
            <Button type="submit" loading={submitting}>Create Plan</Button>
          </div>
        </form>
      </Modal>
    </AdminLayout>
  );
}

