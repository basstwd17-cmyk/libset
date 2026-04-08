import { useMemo, useState } from 'react';
import { ActionRequiredList } from './components/ActionRequiredList';
import { FiltersBar } from './components/FiltersBar';
import { SeatDetailPanel } from './components/SeatDetailPanel';
import { SeatLayout } from './components/SeatLayout';
import { SummaryCards } from './components/SummaryCards';
import { useSeats } from './hooks/useSeats';
import { SeatRecord } from './types';

export default function App() {
  const { seats, filteredSeats, filters, setFilters, updateSeat, setSeatStatus, resetAll, nowTick } = useSeats();
  const [selectedSeatId, setSelectedSeatId] = useState<string>();

  const selectedSeat = useMemo(
    () => seats.find((seat) => seat.seatId === selectedSeatId),
    [selectedSeatId, seats],
  );

  return (
    <main className="min-h-screen bg-slate-100 p-4 text-slate-900">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-4">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">도서관 시험기간 좌석 관리 대시보드</h1>
            <p className="text-sm text-slate-600">교대 근로학생 인수인계를 위한 실시간 상태판</p>
          </div>
          <div className="flex gap-2">
            <button
              className="rounded-md bg-slate-700 px-4 py-2 text-sm text-white"
              onClick={() => {
                const archive = window.confirm('초기화 전에 오늘 로그를 보관할까요? 확인=보관, 취소=미보관');
                resetAll(archive);
              }}
            >
              업무 종료 초기화
            </button>
          </div>
        </header>

        <SummaryCards seats={seats} now={nowTick} />
        <FiltersBar filters={filters} onChange={setFilters} />

        <div className="grid grid-cols-1 gap-4 2xl:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            <SeatLayout seats={filteredSeats} selectedSeatId={selectedSeatId} onSelect={(seat) => setSelectedSeatId(seat.seatId)} />
            <ActionRequiredList seats={seats} onSelect={(seat: SeatRecord) => setSelectedSeatId(seat.seatId)} />
          </div>

          <SeatDetailPanel seat={selectedSeat} onStatus={setSeatStatus} onPatch={updateSeat} />
        </div>
      </div>
    </main>
  );
}
