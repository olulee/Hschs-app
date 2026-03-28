import React from 'react';
import Link from 'next/link';
import { GraduationCap, Twitter, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="font-display text-xl font-semibold text-slate-900">
                Alumni<span className="text-brand-700">Connect</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
              Connecting graduates, fostering community, and celebrating achievements together.
            </p>
            <div className="mt-4 flex gap-3">
              <a href="#" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="mailto:info@alumniconnect.com" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Platform</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link href="/about" className="hover:text-brand-700 transition">About Us</Link></li>
              <li><Link href="/membership" className="hover:text-brand-700 transition">Membership</Link></li>
              <li><Link href="/directory" className="hover:text-brand-700 transition">Directory</Link></li>
              <li><Link href="/register" className="hover:text-brand-700 transition">Join Now</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><a href="mailto:support@alumniconnect.com" className="hover:text-brand-700 transition">Contact Us</a></li>
              <li><Link href="/privacy" className="hover:text-brand-700 transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-brand-700 transition">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} AlumniConnect. All rights reserved.
          </p>
          <p className="text-xs text-slate-400">Built with ❤️ for alumni communities</p>
        </div>
      </div>
    </footer>
  );
}

