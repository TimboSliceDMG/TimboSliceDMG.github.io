import { FILTER_OPTIONS } from '../../data/portfolio';
import type { FilterCategory } from '../../types/portfolio';

interface FilterBarProps {
  activeFilter: FilterCategory;
  onChange: (filter: FilterCategory) => void;
}

export function FilterBar({ activeFilter, onChange }: FilterBarProps) {
  return (
    <div
      className="flex flex-wrap items-center gap-2 pb-6 mb-10 border-b border-slate-800/80"
      role="group"
      aria-label="Filter projects"
    >
      {FILTER_OPTIONS.map((option) => {
        const isActive = option.value === activeFilter;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.value)}
            className={`filter-btn px-3.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 bg-slate-900 text-slate-300 transition-colors cursor-pointer ${
              isActive ? 'active' : 'hover:border-slate-500'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
