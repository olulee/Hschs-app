'use client';
import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { MemberLayout } from '@/components/layout/Layouts';
import { profileApi } from '@/lib/api';
import { AlumniProfile } from '@/types';
import { MemberBadge } from '@/components/ui/Badge';
import { LoadingSpinner, Card } from '@/components/ui/Card';
import { generateAvatarUrl, formatDate } from '@/lib/utils';
import { ArrowLeft, MapPin, Briefcase, GraduationCap, Linkedin, Phone, Mail } from 'lucide-react';

export default function MemberDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [profile, setProfile] = useState<AlumniProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    profileApi.getMemberById(id)
      .then(({ data }) => setProfile(data.profile))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <MemberLayout><LoadingSpinner /></MemberLayout>;
  if (!profile) return <MemberLayout><p className="text-center py-20 text-slate-500">Member not found.</p></MemberLayout>;

  const name = profile.user?.full_name || 'Alumni Member';
  const avatarSrc = profile.profile_image_url || generateAvatarUrl(name);
  const membership = profile.user?.memberships?.[0] as any;

  return (
    <MemberLayout>
      <div className="animate-fade-in">
        <Link href="/directory" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand-700 mb-6 transition">
          <ArrowLeft className="h-4 w-4" /> Back to Directory
        </Link>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Profile Card */}
          <div className="lg:col-span-1 space-y-4">
            <Card>
              {/* Banner */}
              <div className="-mx-6 -mt-6 h-24 rounded-t-xl bg-gradient-to-r from-brand-700 to-brand-500 mb-4" />
              <div className="-mt-16 mb-4">
                <div className="h-20 w-20 overflow-hidden rounded-2xl border-4 border-white shadow-md">
                  <Image src={avatarSrc} alt={name} width={80} height={80} className="h-full w-full object-cover" />
                </div>
              </div>
              <h1 className="font-display text-2xl font-bold text-slate-900">{name}</h1>
              {membership && (
                <div className="mt-2">
                  <MemberBadge status={membership.status} label={membership.badge_label || undefined} />
                </div>
              )}

              <div className="mt-4 space-y-2.5">
                {(profile.occupation || profile.company) && (
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Briefcase className="h-4 w-4 text-slate-400 shrink-0" />
                    <span>{[profile.occupation, profile.company].filter(Boolean).join(' at ')}</span>
                  </div>
                )}
                {(profile.state_city || profile.country) && (
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin className="h-4 w-4 text-slate-400 shrink-0" />
                    <span>{[profile.state_city, profile.country].filter(Boolean).join(', ')}</span>
                  </div>
                )}
                {(profile.department || profile.graduation_year) && (
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <GraduationCap className="h-4 w-4 text-slate-400 shrink-0" />
                    <span>
                      {profile.department}
                      {profile.graduation_year && ` · Class of ${profile.graduation_year}`}
                    </span>
                  </div>
                )}
              </div>

              {/* Contact Links */}
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                {profile.linkedin_url && (
                  <a href={profile.linkedin_url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-brand-700 transition">
                    <Linkedin className="h-4 w-4" /> LinkedIn Profile
                  </a>
                )}
                {profile.phone_number && (
                  <a href={`tel:${profile.phone_number}`}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 transition">
                    <Phone className="h-4 w-4" /> {profile.phone_number}
                  </a>
                )}
              </div>
            </Card>

            {membership && (
              <Card>
                <h3 className="text-sm font-semibold text-slate-700 mb-3">Membership</h3>
                <MemberBadge status={membership.status} label={membership.badge_label || undefined} size="sm" />
                {membership.expiry_date && (
                  <p className="mt-2 text-xs text-slate-500">
                    {membership.status === 'ACTIVE' ? 'Expires' : 'Expired'}: {formatDate(membership.expiry_date)}
                  </p>
                )}
              </Card>
            )}
          </div>

          {/* Bio / Details */}
          <div className="lg:col-span-2 space-y-4">
            {profile.bio && (
              <Card>
                <h2 className="font-display text-lg font-semibold text-slate-800 mb-3">About</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{profile.bio}</p>
              </Card>
            )}
            <Card>
              <h2 className="font-display text-lg font-semibold text-slate-800 mb-4">Details</h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Department', value: profile.department },
                  { label: 'Graduation Year', value: profile.graduation_year ? `Class of ${profile.graduation_year}` : null },
                  { label: 'Occupation', value: profile.occupation },
                  { label: 'Company', value: profile.company },
                  { label: 'Country', value: profile.country },
                  { label: 'City', value: profile.state_city },
                ].filter((d) => d.value).map(({ label, value }) => (
                  <div key={label}>
                    <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">{label}</p>
                    <p className="mt-0.5 text-sm font-medium text-slate-800">{value}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </MemberLayout>
  );
}

