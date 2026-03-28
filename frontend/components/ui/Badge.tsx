'use client';
import React from 'react';
import { cn } from '@/lib/utils';
import { ShieldCheck, ShieldX, Clock, ShieldOff } from 'lucide-react';
import { MembershipStatus } from '@/types';

interface MemberBadgeProps {
  status: MembershipStatus;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const iconMap = {
  ACTIVE: ShieldCheck,
  EXPIRED: ShieldX,
  PENDING: Clock,
  CANCELLED: ShieldOff,
};

const styleMap = {
  ACTIVE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  EXPIRED: 'bg-red-50 text-red-700 border-red-200',
  PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
  CANCELLED: 'bg-gray-50 text-gray-700 border-gray-200',
};

const sizeMap = {
  sm: 'px-2 py-0.5 text-xs gap-1',
  md: 'px-3 py-1 text-sm gap-1.5',
  lg: 'px-4 py-1.5 text-base gap-2',
};

const iconSizeMap = {
  sm: 'h-3 w-3',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
};

export function MemberBadge({ status, label, size = 'md', className }: MemberBadgeProps) {
  const Icon = iconMap[status] || ShieldOff;
  return (
    <span
      className={cn(
        'inline-flex items-center font-semibold rounded-full border',
        styleMap[status] || styleMap.CANCELLED,
        sizeMap[size],
        className
      )}
    >
      <Icon className={iconSizeMap[size]} />
      {label || status.charAt(0) + status.slice(1).toLowerCase()}
    </span>
  );
}

interface StatusBadgeProps {
  status: string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const styles: Record<string, string> = {
    SUCCESSFUL: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    ACTIVE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
    FAILED: 'bg-red-50 text-red-700 border-red-200',
    EXPIRED: 'bg-red-50 text-red-700 border-red-200',
    REFUNDED: 'bg-purple-50 text-purple-700 border-purple-200',
    CANCELLED: 'bg-gray-50 text-gray-600 border-gray-200',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 text-xs font-semibold rounded-full border',
        styles[status] || 'bg-gray-50 text-gray-600 border-gray-200',
        className
      )}
    >
      {status.charAt(0) + status.slice(1).toLowerCase()}
    </span>
  );
}

