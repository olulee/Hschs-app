'use client';
import React, { useEffect, useState } from 'react';
import { MemberLayout } from '@/components/layout/Layouts';
import { membershipApi } from '@/lib/api';
import { MembershipPlan } from '@/types';
import { LoadingSpinner, Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { MembershipStatusCard } from '@/components/membership/MembershipStatusCard';
import { formatCurrency } from '@/lib/utils';
import { useAuth } from '@/lib/auth-context';
import toast from 'react-hot-toast';
import { CheckCircle, ShieldCheck, CreditCard } from 'lucide-react';

export default function MembershipPayPage() {
  const { user } = useAuth();
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [currentMembership, setCurrentMembership] = useState<any>(null);
  const [selectedPlan, setSelectedPlan] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    Promise.all([membershipApi.getPlans(), membershipApi.getMyMembership()])
      .then(([plansRes, membershipRes]) => {
        setPlans(plansRes.data.plans);
        setCurrentMembership(membershipRes.data.membership);
        if (plansRes.data.plans.length > 0) {
          setSelectedPlan(plansRes.data.plans[0].id);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handlePay = async () => {
    if (!selectedPlan) return;
    setPaying(true);
    try {
      const { data } = await membershipApi.initiatePay(selectedPlan);
      const plan = plans.find((p) => p.id === selectedPlan)!;

      // Initialize Paystack inline
      const PaystackPop = (window as any).PaystackPop;
      if (!PaystackPop) {
        toast.error('Payment gateway not loaded. Please refresh.');
        return;
      }

      const handler = PaystackPop.setup({
        key: data.paystack_public_key || process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY,
        email: user?.email,
        amount: plan.amount * 100,
        currency: 'NGN',
        ref: `ALM-${Date.now()}`,
        metadata: {
          user_id: user?.id,
          membership_id: data.membership.id,
        },
        callback: (response: any) => {
          toast.success('Payment successful! Membership activated.');
        },
        onClose: () => toast('Payment window closed.'),
      });
      handler.openIframe();
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Failed to initiate payment');
    } finally {
      setPaying(false);
    }
  };

  if (loading) return <MemberLayout><LoadingSpinner /></MemberLayout>;

  return (
    <MemberLayout>
      {/* Paystack Script */}
      <script src="https://js.paystack.co/v1/inline.js" async />

      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900">Pay Membership Dues</h1>
          <p className="mt-1 text-slate-500">Select a plan and complete payment to activate your membership badge</p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-5">
            {/* Plans */}
            <Card>
              <h2 className="font-display text-lg font-semibold text-slate-800 mb-4">
                <ShieldCheck className="inline h-5 w-5 text-brand-600 mr-2" />
                Choose a Membership Plan
              </h2>
              {plans.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-8">No plans available at this time.</p>
              ) : (
                <div className="space-y-3">
                  {plans.map((plan) => (
                    <label
                      key={plan.id}
                      className={`flex items-center gap-4 cursor-pointer rounded-xl border-2 p-4 transition-all ${
                        selectedPlan === plan.id
                          ? 'border-brand-500 bg-brand-50'
                          : 'border-slate-100 bg-white hover:border-slate-200'
                      }`}
                    >
                      <input
                        type="radio"
                        name="plan"
                        value={plan.id}
                        checked={selectedPlan === plan.id}
                        onChange={() => setSelectedPlan(plan.id)}
                        className="hidden"
                      />
                      <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                        selectedPlan === plan.id ? 'border-brand-600 bg-brand-600' : 'border-slate-300'
                      }`}>
                        {selectedPlan === plan.id && <div className="h-2 w-2 rounded-full bg-white" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-slate-800">{plan.name}</p>
                          <p className="font-bold text-brand-700">{formatCurrency(plan.amount)}</p>
                        </div>
                        <p className="text-sm text-slate-500 mt-0.5">
                          {plan.duration_in_months} month(s) · Badge: <span className="font-medium text-slate-700">{plan.badge_label}</span>
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </Card>

            {/* Benefits Summary */}
            <Card>
              <h2 className="font-display text-lg font-semibold text-slate-800 mb-3">What You Get</h2>
              <ul className="space-y-2">
                {[
                  'Active Member badge on your profile',
                  'Full access to the alumni directory',
                  'Invitation to exclusive alumni events',
                  'Monthly newsletter & updates',
                  'Career networking opportunities',
                ].map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </Card>

            <Button
              className="w-full"
              size="lg"
              loading={paying}
              disabled={!selectedPlan}
              icon={<CreditCard className="h-5 w-5" />}
              onClick={handlePay}
            >
              Pay with Paystack
            </Button>
          </div>

          {/* Sidebar */}
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-800 mb-3">Current Status</h2>
            <MembershipStatusCard membership={currentMembership} />
          </div>
        </div>
      </div>
    </MemberLayout>
  );
}

