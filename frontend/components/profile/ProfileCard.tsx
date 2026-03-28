'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AlumniProfile, Membership } from '@/types';
import { cn, generateAvatarUrl, getInitials } from '@/lib/utils';
import { MemberBadge } from '@/components/ui/Badge';
import { MapPin, Briefcase, GraduationCap, Linkedin, ExternalLink } from 'lucide-react';

interface ProfileCardProps {
  profile: AlumniProfile;
  membership?: Membership;
  compact?: boolean;
  className?: string;
}

export function ProfileCard({ profile, membership, compact = false, className }: ProfileCardProps) {
  const name = profile.user?.full_name || 'Alumni Member';
  const avatarSrc = profile.profile_image_url || generateAvatarUrl(name);

  if (compact) {
    return (
      <Link
        href={`/directory/${profile.user_id}`}
        className={cn(
          'flex items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm hover:border-brand-200 hover:shadow-md transition-all group',
          className
        )}
      >
        <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-white shadow-sm">
          <Image src={avatarSrc} alt={name} width={48} height={48} className="h-full w-full object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold text-slate-800 truncate group-hover:text-brand-700 transition">{name}</p>
            {membership?.status === 'ACTIVE' && (
              <MemberBadge status="ACTIVE" size="sm" />
            )}
          </div>
          <p className="text-xs text-slate-500 truncate mt-0.5">
            {profile.occupation || 'Alumni'}{profile.company ? ` · ${profile.company}` : ''}
          </p>
          {profile.graduation_year && (
            <p className="text-xs text-brand-600 font-medium mt-0.5">Class of {profile.graduation_year}</p>
          )}
        </div>
        <ExternalLink className="h-4 w-4 text-slate-300 group-hover:text-brand-500 transition shrink-0" />
      </Link>
    );
  }

  return (
    <div className={cn('rounded-xl border border-slate-100 bg-white shadow-sm overflow-hidden', className)}>
      {/* Header Banner */}
      <div className="h-20 bg-gradient-to-r from-brand-700 to-brand-500" />

      <div className="px-6 pb-6">
        <div className="flex items-end justify-between -mt-10 mb-4">
          <div className="h-20 w-20 overflow-hidden rounded-2xl border-4 border-white shadow-md">
            <Image src={avatarSrc} alt={name} width={80} height={80} className="h-full w-full object-cover" />
          </div>
          {membership && <MemberBadge status={membership.status} label={membership.badge_label || undefined} />}
        </div>

        <h3 className="text-xl font-semibold text-slate-900 font-display">{name}</h3>

        <div className="mt-3 space-y-2">
          {(profile.occupation || profile.company) && (
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Briefcase className="h-4 w-4 text-slate-400 shrink-0" />
              <span className="truncate">{[profile.occupation, profile.company].filter(Boolean).join(' at ')}</span>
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

        {profile.bio && (
          <p className="mt-4 text-sm text-slate-500 leading-relaxed line-clamp-3">{profile.bio}</p>
        )}

        <div className="mt-4 flex items-center gap-2">
          {profile.linkedin_url && (
            <a
              href={profile.linkedin_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-brand-700 transition"
            >
              <Linkedin className="h-3.5 w-3.5" /> LinkedIn
            </a>
          )}
          <Link
            href={`/directory/${profile.user_id}`}
            className="flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700 hover:bg-brand-100 transition"
          >
            View Profile <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}

