import React from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layout/Layouts';
import { CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';

const tiers = [
  {
    name: 'Annual Membership',
    price: '₦5,000',
    period: '/year',
    badge: 'Active Member',
    description: 'Full access to all alumni benefits for one year.',
    features: [
      'Active Member badge on profile',
      'Full alumni directory access',
      'Exclusive event invitations',
      'Monthly newsletter',
      'Career referral network',
      'Vote at AGM',
    ],
    cta: 'Get Started',
    highlight: true,
  },
  {
    name: 'Life Membership',
    price: '₦30,000',
    period: 'one-time',
    badge: 'Life Member',
    description: 'Pay once and enjoy lifetime membership benefits.',
    features: [
      'Life Member gold badge',
      'All annual benefits, forever',
      'Priority event seating',
      'Founding member recognition',
      'Personalised alumni ID card',
      'Legacy donor recognition',
    ],
    cta: 'Join for Life',
    highlight: false,
  },
];

export default function MembershipPage() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-950 to-brand-700 text-white py-24 text-center">
        <div className="mx-auto max-w-3xl px-4">
          <ShieldCheck className="mx-auto h-14 w-14 text-gold-400 mb-4" />
          <h1 className="font-display text-5xl font-bold">Membership Benefits</h1>
          <p className="mt-4 text-brand-100 text-lg max-w-xl mx-auto">
            Invest in your alumni community. Your dues fund scholarships, events, and the programs that keep our network thriving.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-slate-900">Choose Your Plan</h2>
            <p className="mt-3 text-slate-500">Flexible options to fit every alumnus</p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl border-2 p-8 flex flex-col ${
                  tier.highlight
                    ? 'border-brand-500 shadow-xl shadow-brand-100'
                    : 'border-slate-100 shadow-sm'
                }`}
              >
                {tier.highlight && (
                  <span className="mb-4 self-start rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white uppercase tracking-wide">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-2xl font-bold text-slate-900">{tier.name}</h3>
                <div className="mt-3 flex items-end gap-1">
                  <span className="font-display text-4xl font-bold text-brand-700">{tier.price}</span>
                  <span className="text-slate-500 mb-1">{tier.period}</span>
                </div>
                <p className="mt-3 text-sm text-slate-500">{tier.description}</p>

                <div className="mt-6 flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2">
                  <ShieldCheck className="h-4 w-4 text-brand-600" />
                  <span className="text-sm font-semibold text-slate-700">Badge: {tier.badge}</span>
                </div>

                <ul className="mt-6 space-y-3 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-slate-700">
                      <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/register"
                  className={`mt-8 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-all hover:scale-105 ${
                    tier.highlight
                      ? 'bg-brand-700 text-white shadow-lg hover:bg-brand-800'
                      : 'border border-brand-200 text-brand-700 hover:bg-brand-50'
                  }`}
                >
                  {tier.cta} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ-style notes */}
      <section className="py-16 bg-slate-50 border-t border-slate-100">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="font-display text-2xl font-bold text-slate-900 text-center mb-8">Common Questions</h2>
          <div className="space-y-4">
            {[
              { q: 'When does my membership start?', a: 'Your membership activates immediately after a successful payment. Your badge and directory access are available right away.' },
              { q: 'What payment methods are accepted?', a: 'We use Paystack, which supports cards (Visa, Mastercard), bank transfer, and USSD payments.' },
              { q: 'Can I get a receipt?', a: 'Yes. After payment, a receipt is available in your Payment History page.' },
              { q: 'What happens when my membership expires?', a: 'Your badge changes to "Expired" and directory access is restricted until you renew.' },
            ].map(({ q, a }) => (
              <div key={q} className="rounded-xl bg-white border border-slate-100 p-5 shadow-sm">
                <p className="font-semibold text-slate-800">{q}</p>
                <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

