'use client';
import React from 'react';
import { Input, Select } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Search, SlidersHorizontal, X } from 'lucide-react';

interface DirectoryFiltersProps {
  filters: {
    search: string;
    graduation_year: string;
    department: string;
    country: string;
  };
  onChange: (filters: any) => void;
  onReset: () => void;
}

const currentYear = new Date().getFullYear();
const yearOptions = Array.from({ length: 40 }, (_, i) => ({
  value: currentYear - i,
  label: String(currentYear - i),
}));

const departments = [
  'Computer Science', 'Engineering', 'Medicine', 'Law', 'Business Administration',
  'Economics', 'Accounting', 'Mass Communication', 'Political Science', 'Architecture',
  'Pharmacy', 'Nursing', 'Agriculture', 'Education', 'Arts & Humanities',
];

export function DirectoryFilters({ filters, onChange, onReset }: DirectoryFiltersProps) {
  const hasFilters = filters.search || filters.graduation_year || filters.department || filters.country;

  return (
    <div className="rounded-xl border border-slate-100 bg-white p-4 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </div>
        {hasFilters && (
          <button onClick={onReset} className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 transition">
            <X className="h-3.5 w-3.5" /> Clear
          </button>
        )}
      </div>

      <Input
        placeholder="Search by name..."
        value={filters.search}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
        icon={<Search className="h-4 w-4" />}
      />

      <Select
        placeholder="Graduation Year"
        value={filters.graduation_year}
        onChange={(e) => onChange({ ...filters, graduation_year: e.target.value })}
        options={yearOptions}
      />

      <Select
        placeholder="Department"
        value={filters.department}
        onChange={(e) => onChange({ ...filters, department: e.target.value })}
        options={departments.map((d) => ({ value: d, label: d }))}
      />

      <Input
        placeholder="Country"
        value={filters.country}
        onChange={(e) => onChange({ ...filters, country: e.target.value })}
      />
    </div>
  );
}

