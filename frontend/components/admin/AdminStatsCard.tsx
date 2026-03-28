import React from 'react';
import { AdminStats } from '@/types';
import { StatCard } from '@/components/ui/Card';
import { Users, UserCheck, UserX, DollarSign } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

export function AdminStatsGrid({ stats }: { stats: AdminStats }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard
        title="Total Members"
        value={stats.totalMembers.toLocaleString()}
        icon={<Users className="h-6 w-6" />}
        color="blue"
      />
      <StatCard
        title="Active Members"
        value={stats.activeMembers.toLocaleString()}
        icon={<UserCheck className="h-6 w-6" />}
        color="green"
      />
      <StatCard
        title="Expired Memberships"
        value={stats.expiredMembers.toLocaleString()}
        icon={<UserX className="h-6 w-6" />}
        color="red"
      />
      <StatCard
        title="Total Revenue"
        value={formatCurrency(stats.totalRevenue)}
        icon={<DollarSign className="h-6 w-6" />}
        color="amber"
      />
    </div>
  );
}

