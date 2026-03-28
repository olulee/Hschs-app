'use client';
import React, { useEffect, useState, useCallback } from 'react';
import { MemberLayout } from '@/components/layout/Layouts';
import { profileApi } from '@/lib/api';
import { AlumniProfile } from '@/types';
import { ProfileCard } from '@/components/profile/ProfileCard';
import { DirectoryFilters } from '@/components/directory/DirectoryFilters';
import { LoadingSpinner, EmptyState } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Users } from 'lucide-react';

const defaultFilters = { search: '', graduation_year: '', department: '', country: '' };

export default function DirectoryPage() {
  const [members, setMembers] = useState<AlumniProfile[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(defaultFilters);
  const LIMIT = 12;

  const fetchMembers = useCallback(async (f = filters, p = page) => {
    setLoading(true);
    try {
      const params: Record<string, string | number> = { page: p, limit: LIMIT };
      if (f.search) params.search = f.search;
      if (f.graduation_year) params.graduation_year = f.graduation_year;
      if (f.department) params.department = f.department;
      if (f.country) params.country = f.country;

      const { data } = await profileApi.getMembers(params);
      setMembers(data.members || []);
      setTotal(data.total || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    const timer = setTimeout(() => fetchMembers(filters, 1), 300);
    return () => clearTimeout(timer);
  }, [filters]);

  useEffect(() => {
    fetchMembers(filters, page);
  }, [page]);

  const handleFilterChange = (newFilters: typeof filters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <MemberLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-900">Alumni Directory</h1>
            <p className="mt-1 text-slate-500">
              {total > 0 ? `${total.toLocaleString()} alumni found` : 'Search and connect with graduates'}
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-sm font-medium text-brand-700">
            <Users className="h-4 w-4" />
            {total.toLocaleString()} members
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
          {/* Filters */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <DirectoryFilters
                filters={filters}
                onChange={handleFilterChange}
                onReset={() => { handleFilterChange(defaultFilters); }}
              />
            </div>
          </div>

          {/* Members Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <LoadingSpinner />
            ) : members.length === 0 ? (
              <EmptyState
                title="No alumni found"
                description="Try adjusting your search or filters to find alumni."
                action={<Button variant="secondary" onClick={() => handleFilterChange(defaultFilters)}>Clear Filters</Button>}
              />
            ) : (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {members.map((profile) => (
                    <ProfileCard
                      key={profile.id}
                      profile={profile}
                      membership={profile.user?.memberships?.[0] as any}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={page === 1}
                      onClick={() => setPage(p => p - 1)}
                    >
                      Previous
                    </Button>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((p) => (
                        <button
                          key={p}
                          onClick={() => setPage(p)}
                          className={`h-8 w-8 rounded-lg text-sm font-medium transition ${
                            p === page
                              ? 'bg-brand-700 text-white'
                              : 'text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={page === totalPages}
                      onClick={() => setPage(p => p + 1)}
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </MemberLayout>
  );
}

