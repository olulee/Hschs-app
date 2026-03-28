'use client';
import React, { useEffect, useState, useCallback } from 'react';
import { AdminLayout } from '@/components/layout/Layouts';
import { adminApi } from '@/lib/api';
import { LoadingSpinner, EmptyState, Card } from '@/components/ui/Card';
import { StatusBadge, MemberBadge } from '@/components/ui/Badge';
import { Input, Select } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';
import { Search, UserCheck, UserX, Download } from 'lucide-react';

export default function AdminMembersPage() {
  const [members, setMembers] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [statusModal, setStatusModal] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [updating, setUpdating] = useState(false);
  const LIMIT = 20;

  const fetchMembers = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await adminApi.getMembers({ search, page, limit: LIMIT });
      setMembers(data.users || []);
      setTotal(data.total || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [search, page]);

  useEffect(() => {
    const t = setTimeout(fetchMembers, 300);
    return () => clearTimeout(t);
  }, [fetchMembers]);

  const handleUpdateStatus = async () => {
    if (!selectedMember || !newStatus) return;
    setUpdating(true);
    try {
      await adminApi.updateMemberStatus(selectedMember.id, newStatus);
      toast.success('Membership status updated');
      setStatusModal(false);
      fetchMembers();
    } catch {
      toast.error('Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <AdminLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-slate-900">Members</h1>
            <p className="mt-1 text-slate-500">{total.toLocaleString()} registered members</p>
          </div>
          <Button variant="secondary" size="sm" icon={<Download className="h-4 w-4" />}>
            Export CSV
          </Button>
        </div>

        <Card>
          <div className="mb-4">
            <Input
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              icon={<Search className="h-4 w-4" />}
            />
          </div>

          {loading ? <LoadingSpinner /> : members.length === 0 ? (
            <EmptyState title="No members found" description="Try adjusting your search." />
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-100">
                      {['Member', 'Department', 'Grad Year', 'Membership', 'Joined', 'Actions'].map((h) => (
                        <th key={h} className="pb-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {members.map((member) => {
                      const membership = member.memberships?.[0];
                      return (
                        <tr key={member.id} className="hover:bg-slate-50 transition">
                          <td className="py-3">
                            <div>
                              <p className="font-medium text-slate-800">{member.full_name}</p>
                              <p className="text-xs text-slate-500">{member.email}</p>
                            </div>
                          </td>
                          <td className="py-3 text-slate-600">{member.profile?.department || '—'}</td>
                          <td className="py-3 text-slate-600">
                            {member.profile?.graduation_year ? `Class of ${member.profile.graduation_year}` : '—'}
                          </td>
                          <td className="py-3">
                            {membership
                              ? <MemberBadge status={membership.status} size="sm" />
                              : <span className="text-xs text-slate-400">None</span>}
                          </td>
                          <td className="py-3 text-slate-500">{formatDate(member.created_at)}</td>
                          <td className="py-3">
                            <button
                              onClick={() => { setSelectedMember(member); setNewStatus(membership?.status || 'ACTIVE'); setStatusModal(true); }}
                              className="text-xs font-medium text-brand-600 hover:text-brand-800 transition"
                            >
                              Update Status
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-5 flex items-center justify-between">
                  <p className="text-sm text-slate-500">
                    Showing {(page - 1) * LIMIT + 1}–{Math.min(page * LIMIT, total)} of {total}
                  </p>
                  <div className="flex gap-2">
                    <Button variant="secondary" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}>Previous</Button>
                    <Button variant="secondary" size="sm" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next</Button>
                  </div>
                </div>
              )}
            </>
          )}
        </Card>
      </div>

      {/* Status Modal */}
      <Modal open={statusModal} onClose={() => setStatusModal(false)} title="Update Membership Status" size="sm">
        {selectedMember && (
          <div className="space-y-4">
            <div className="rounded-lg bg-slate-50 p-3">
              <p className="font-semibold text-slate-800">{selectedMember.full_name}</p>
              <p className="text-xs text-slate-500">{selectedMember.email}</p>
            </div>
            <Select
              label="New Status"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              options={[
                { value: 'ACTIVE', label: 'Active' },
                { value: 'EXPIRED', label: 'Expired' },
                { value: 'PENDING', label: 'Pending' },
                { value: 'CANCELLED', label: 'Cancelled' },
              ]}
            />
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setStatusModal(false)}>Cancel</Button>
              <Button loading={updating} onClick={handleUpdateStatus}>Update</Button>
            </div>
          </div>
        )}
      </Modal>
    </AdminLayout>
  );
}

