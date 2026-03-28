import React from 'react';
import Link from 'next/link';
import { PublicLayout } from '@/components/layout/Layouts';
import { ArrowRight, Heart, Globe, Award, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <PublicLayout>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-400">Our Story</span>
          <h1 className="mt-3 font-display text-5xl font-bold leading-tight">
            More Than a Network —<br />A Family of Graduates
          </h1>
          <p className="mt-6 text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Since our founding, the Alumni Association has been dedicated to maintaining the bonds formed during academic years, supporting the institution, and fostering lifelong connections.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">Mission</span>
              <h2 className="mt-2 font-display text-4xl font-bold text-slate-900">
                Connecting Generations of Graduates
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Our mission is to cultivate a vibrant, engaged alumni community that supports professional development, fosters lifelong friendships, and gives back to the institution that shaped us all.
              </p>
              <p className="mt-3 text-slate-600 leading-relaxed">
                We believe that an alumnus&apos;s journey doesn&apos;t end at graduation — it evolves, grows, and continues to create impact in the world.
              </p>
              <Link href="/register" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-800">
                Join the Community <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Heart, title: 'Community First', desc: 'We put our alumni community at the centre of everything we do.' },
                { icon: Globe, title: 'Global Reach', desc: 'Alumni in over 45 countries, spanning every continent.' },
                { icon: Award, title: 'Excellence', desc: 'Recognising and celebrating the achievements of our graduates.' },
                { icon: Users, title: 'Inclusion', desc: 'A network that welcomes all graduates, regardless of year or department.' },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="rounded-2xl bg-slate-50 border border-slate-100 p-5">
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

      {/* CTA */}
      <section className="py-16 bg-brand-50 border-y border-brand-100">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-slate-900">Be Part of the Story</h2>
          <p className="mt-3 text-slate-500">Register today and become an active member of the alumni family.</p>
          <div className="mt-6 flex justify-center gap-4">
            <Link href="/register" className="btn-primary">Create Account</Link>
            <Link href="/membership" className="btn-secondary">View Benefits</Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

