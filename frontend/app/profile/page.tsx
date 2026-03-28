'use client';
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import Image from 'next/image';
import { MemberLayout } from '@/components/layout/Layouts';
import { useAuth } from '@/lib/auth-context';
import { profileApi } from '@/lib/api';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { MemberBadge } from '@/components/ui/Badge';
import { generateAvatarUrl } from '@/lib/utils';
import { User, Briefcase, MapPin, GraduationCap, Link as LinkIcon, Save } from 'lucide-react';

const currentYear = new Date().getFullYear();
const yearOptions = Array.from({ length: 40 }, (_, i) => ({
  value: currentYear - i,
  label: String(currentYear - i),
}));

const schema = z.object({
  full_name: z.string().min(2, 'Name must be at least 2 characters'),
  graduation_year: z.string().optional(),
  department: z.string().optional(),
  occupation: z.string().optional(),
  company: z.string().optional(),
  country: z.string().optional(),
  state_city: z.string().optional(),
  bio: z.string().max(500, 'Bio must be under 500 characters').optional(),
  phone_number: z.string().optional(),
  linkedin_url: z.string().url('Enter a valid URL').optional().or(z.literal('')),
  profile_image_url: z.string().url('Enter a valid image URL').optional().or(z.literal('')),
});

type FormData = z.infer<typeof schema>;

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, reset, watch, formState: { errors, isDirty } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const imageUrl = watch('profile_image_url');
  const fullName = watch('full_name');

  useEffect(() => {
    if (user) {
      reset({
        full_name: user.full_name || '',
        graduation_year: user.profile?.graduation_year?.toString() || '',
        department: user.profile?.department || '',
        occupation: user.profile?.occupation || '',
        company: user.profile?.company || '',
        country: user.profile?.country || '',
        state_city: user.profile?.state_city || '',
        bio: user.profile?.bio || '',
        phone_number: user.profile?.phone_number || '',
        linkedin_url: user.profile?.linkedin_url || '',
        profile_image_url: user.profile?.profile_image_url || '',
      });
    }
  }, [user, reset]);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      await profileApi.updateMyProfile(data);
      await refreshUser();
      toast.success('Profile updated successfully!');
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const activeMembership = user?.memberships?.[0];
  const avatarSrc = imageUrl || user?.profile?.profile_image_url || generateAvatarUrl(fullName || user?.full_name || 'A');

  return (
    <MemberLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-900">My Profile</h1>
            <p className="mt-1 text-slate-500">Keep your information up to date</p>
          </div>
          {activeMembership && (
            <MemberBadge status={activeMembership.status} label={activeMembership.badge_label || undefined} />
          )}
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Avatar Preview */}
            <div className="lg:col-span-1">
              <Card>
                <div className="text-center">
                  <div className="mx-auto h-28 w-28 overflow-hidden rounded-2xl border-4 border-white shadow-lg">
                    <Image
                      src={avatarSrc}
                      alt={fullName || 'Profile'}
                      width={112} height={112}
                      className="h-full w-full object-cover"
                      key={avatarSrc}
                    />
                  </div>
                  <p className="mt-3 font-display text-lg font-semibold text-slate-800">{fullName || user?.full_name}</p>
                  <p className="text-sm text-slate-500">{user?.email}</p>
                  {activeMembership && (
                    <div className="mt-2 flex justify-center">
                      <MemberBadge status={activeMembership.status} size="sm" />
                    </div>
                  )}
                </div>
                <div className="mt-5">
                  <Input
                    label="Profile Image URL"
                    placeholder="https://..."
                    hint="Paste a public image URL"
                    {...register('profile_image_url')}
                    error={errors.profile_image_url?.message}
                  />
                </div>
              </Card>
            </div>

            {/* Form Fields */}
            <div className="lg:col-span-2 space-y-5">
              {/* Personal Info */}
              <Card>
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-slate-800 mb-5">
                  <User className="h-5 w-5 text-brand-600" /> Personal Information
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Input label="Full Name" required error={errors.full_name?.message} {...register('full_name')} />
                  </div>
                  <Input label="Phone Number" type="tel" placeholder="+234..." {...register('phone_number')} />
                  <Input label="LinkedIn URL" placeholder="https://linkedin.com/in/..." icon={<LinkIcon className="h-4 w-4" />} error={errors.linkedin_url?.message} {...register('linkedin_url')} />
                  <div className="sm:col-span-2">
                    <Textarea label="Bio" placeholder="Tell your alumni community about yourself..." error={errors.bio?.message} {...register('bio')} />
                  </div>
                </div>
              </Card>

              {/* Academic Info */}
              <Card>
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-slate-800 mb-5">
                  <GraduationCap className="h-5 w-5 text-brand-600" /> Academic Information
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Select
                    label="Graduation Year"
                    placeholder="Select year"
                    options={yearOptions}
                    {...register('graduation_year')}
                  />
                  <Input label="Department / Faculty" placeholder="e.g. Computer Science" {...register('department')} />
                </div>
              </Card>

              {/* Professional Info */}
              <Card>
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-slate-800 mb-5">
                  <Briefcase className="h-5 w-5 text-brand-600" /> Professional Information
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input label="Job Title / Occupation" placeholder="e.g. Software Engineer" {...register('occupation')} />
                  <Input label="Company / Organisation" placeholder="e.g. Google" {...register('company')} />
                </div>
              </Card>

              {/* Location */}
              <Card>
                <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-slate-800 mb-5">
                  <MapPin className="h-5 w-5 text-brand-600" /> Location
                </h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Input label="Country" placeholder="e.g. Nigeria" {...register('country')} />
                  <Input label="State / City" placeholder="e.g. Lagos" {...register('state_city')} />
                </div>
              </Card>

              <div className="flex justify-end">
                <Button type="submit" loading={loading} disabled={!isDirty} icon={<Save className="h-4 w-4" />}>
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </MemberLayout>
  );
}

