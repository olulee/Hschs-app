import React from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layout/Layouts';
import { GraduationCap, Users, ShieldCheck, ArrowRight, Star, Globe, Briefcase } from 'lucide-react';

export default function HomePage() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-800 to-brand-600 text-white">
        <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)', backgroundSize: '48px 48px'}} />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-36">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
              <Star className="h-3.5 w-3.5 text-gold-400" />
              <span>Join thousands of connected alumni</span>
            </div>
            <h1 className="font-display text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Stay Connected.
              <br />
              <span className="text-gold-400">Grow Together.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-brand-100 leading-relaxed">
              The official alumni platform for graduates to connect, collaborate, and celebrate their shared journey. Join your community today.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/register" className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3 text-sm font-bold text-brand-950 shadow-lg hover:bg-gold-400 transition-all hover:scale-105">
                Join the Network <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/membership" className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition">
                View Benefits
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="relative border-t border-white/10 bg-brand-950/40 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { label: 'Registered Alumni', value: '10,000+' },
                { label: 'Countries Represented', value: '45+' },
                { label: 'Active Members', value: '3,200+' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl font-bold text-gold-400">{s.value}</p>
                  <p className="text-xs text-brand-200 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">Our Community</span>
              <h2 className="mt-2 font-display text-4xl font-bold text-slate-900">
                A Network Built on Shared Experiences
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Our alumni association has been connecting graduates for decades. From fresh graduates to industry veterans, our network spans every profession and continent — united by the bond of shared academic experience.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Professional mentorship & career support',
                  'Exclusive networking events & meetups',
                  'Access to a verified alumni directory',
                  'Recognition & awards programs',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-slate-700">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-100 text-brand-700">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800 transition">
                Learn More About Us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Users, title: 'Alumni Directory', desc: 'Search & connect with verified graduates worldwide' },
                { icon: ShieldCheck, title: 'Member Badge', desc: 'Showcase your active membership status' },
                { icon: Globe, title: 'Global Network', desc: 'Connect with alumni across 45+ countries' },
                { icon: Briefcase, title: 'Career Growth', desc: 'Leverage alumni connections for opportunities' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="rounded-2xl border border-slate-100 bg-slate-50 p-5 hover:border-brand-200 hover:bg-brand-50/50 transition">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Membership Benefits */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">Why Pay Dues</span>
          <h2 className="mt-2 font-display text-4xl font-bold text-slate-900">Benefits of Paid Membership</h2>
          <p className="mt-3 text-slate-500 max-w-xl mx-auto">
            Your membership dues fund community programs, scholarships, and events that benefit all alumni.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { emoji: '🏅', title: 'Active Member Badge', desc: 'Display your verified member status on your profile and directory listing.' },
              { emoji: '📖', title: 'Full Directory Access', desc: 'Search and connect with the complete alumni database by name, department, year, or location.' },
              { emoji: '🎓', title: 'Scholarship Fund Access', desc: 'Your dues contribute to scholarships and bursaries for current students.' },
              { emoji: '🤝', title: 'Priority Event Access', desc: 'Get first access and discounted tickets to alumni reunions, galas, and networking events.' },
              { emoji: '📰', title: 'Alumni Newsletter', desc: 'Stay updated with exclusive monthly newsletter featuring alumni spotlights and news.' },
              { emoji: '💼', title: 'Career Referrals', desc: 'Access and post to the exclusive alumni job board and referral network.' },
            ].map(({ emoji, title, desc }) => (
              <div key={title} className="rounded-2xl bg-white border border-slate-100 p-6 text-left shadow-sm hover:shadow-md hover:border-brand-200 transition">
                <span className="text-3xl">{emoji}</span>
                <h3 className="mt-3 font-semibold text-slate-800">{title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link href="/register" className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-8 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-brand-800 transition-all hover:scale-105">
              Become a Member <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-brand-700 to-brand-600 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <GraduationCap className="mx-auto h-14 w-14 text-gold-400 mb-4" />
          <h2 className="font-display text-4xl font-bold">Ready to reconnect?</h2>
          <p className="mt-3 text-brand-100 text-lg">Join your alumni network today. It only takes a few minutes.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/register" className="rounded-xl bg-white px-8 py-3 text-sm font-bold text-brand-700 shadow hover:bg-brand-50 transition">
              Create Account
            </Link>
            <Link href="/login" className="rounded-xl border border-white/30 px-8 py-3 text-sm font-semibold text-white hover:bg-white/10 transition">
              Sign In
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

