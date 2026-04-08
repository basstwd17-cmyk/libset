import { STATUS_LABEL } from '../constants';
import { AppFilters, SeatStatus } from '../types';

interface Props {
  filters: AppFilters;
  onChange: (next: AppFilters) => void;
}

export function FiltersBar({ filters, onChange }: Props) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
        <input
          className="rounded-md border border-slate-300 px-3 py-2"
          placeholder="좌석 번호 검색 (예: A1-3, R5)"
          value={filters.query}
          onChange={(e) => onChange({ ...filters, query: e.target.value })}
        />
        <select
          className="rounded-md border border-slate-300 px-3 py-2"
          value={filters.status}
          onChange={(e) => onChange({ ...filters, status: e.target.value as 'ALL' | SeatStatus })}
        >
          <option value="ALL">전체 상태</option>
          {Object.entries(STATUS_LABEL).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={filters.onlyNeedsAction} onChange={(e) => onChange({ ...filters, onlyNeedsAction: e.target.checked })} />
          경고 필요만
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={filters.onlyNonEmpty} onChange={(e) => onChange({ ...filters, onlyNonEmpty: e.target.checked })} />
          비어있지 않은 좌석만
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={filters.sortByRecent} onChange={(e) => onChange({ ...filters, sortByRecent: e.target.checked })} />
          최근 수정 순
        </label>
      </div>
    </div>
  );
}
