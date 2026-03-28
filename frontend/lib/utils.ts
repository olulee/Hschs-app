import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format, formatDistanceToNow, isAfter } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = 'NGN') {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string | Date) {
  return format(new Date(date), 'MMM d, yyyy');
}

export function formatRelative(date: string | Date) {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function isMembershipActive(expiry_date?: string | null): boolean {
  if (!expiry_date) return false;
  return isAfter(new Date(expiry_date), new Date());
}

export function getMembershipStatusColor(status: string) {
  switch (status) {
    case 'ACTIVE': return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    case 'EXPIRED': return 'text-red-600 bg-red-50 border-red-200';
    case 'PENDING': return 'text-amber-600 bg-amber-50 border-amber-200';
    case 'CANCELLED': return 'text-gray-600 bg-gray-50 border-gray-200';
    default: return 'text-gray-600 bg-gray-50 border-gray-200';
  }
}

export function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export function generateAvatarUrl(name: string) {
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=3b5bdb&color=fff&size=128`;
}

