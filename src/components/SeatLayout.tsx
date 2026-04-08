import clsx from 'clsx';
import { STATUS_COLOR, STATUS_LABEL } from '../constants';
import { SeatRecord } from '../types';
import { diffMinutes, toHumanElapsed } from '../utils/time';

interface Props {
  seats: SeatRecord[];
  selectedSeatId?: string;
  onSelect: (seat: SeatRecord) => void;
}

export function SeatLayout({ seats, selectedSeatId, onSelect }: Props) {
  const leftTables = groupLeftTables(seats.filter((s) => s.zone === 'LEFT'));
  const rightSeats = seats.filter((s) => s.zone === 'RIGHT').sort((a, b) => a.tableId.localeCompare(b.tableId, undefined, { numeric: true }));

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_220px]">
      <section className="rounded-xl bg-white p-4 shadow-sm">
        <h2 className="mb-3 font-semibold">왼쪽 6인용 테이블 구역 (4행 x 3열)</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {leftTables.map(({ tableId, tableSeats }) => (
            <div key={tableId} className="rounded-lg border border-slate-200 p-3">
              <p className="mb-2 text-sm font-medium text-slate-600">테이블 {tableId}</p>
              <div className="grid grid-cols-3 gap-2">
                {tableSeats.map((seat) => (
                  <button
                    key={seat.seatId}
                    className={clsx(
                      'rounded-md p-2 text-left text-xs',
                      STATUS_COLOR[seat.status],
                      selectedSeatId === seat.seatId && 'ring-2 ring-slate-900',
                    )}
                    onClick={() => onSelect(seat)}
                  >
                    <p className="font-semibold">{seat.displayName}</p>
                    <p>{STATUS_LABEL[seat.status]}</p>
                    <p>{toHumanElapsed(diffMinutes(seat.awayStartTime))}</p>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl bg-white p-4 shadow-sm">
        <h2 className="mb-3 font-semibold">오른쪽 1열 10행 (R1~R10)</h2>
        <div className="grid grid-cols-1 gap-2">
          {rightSeats.map((seat) => (
            <button
              key={seat.seatId}
              className={clsx('rounded-md p-2 text-left text-sm', STATUS_COLOR[seat.status], selectedSeatId === seat.seatId && 'ring-2 ring-slate-900')}
              onClick={() => onSelect(seat)}
            >
              <p className="font-semibold">{seat.displayName}</p>
              <p className="text-xs">{STATUS_LABEL[seat.status]}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

const groupLeftTables = (leftSeats: SeatRecord[]) => {
  const map = new Map<string, SeatRecord[]>();
  leftSeats.forEach((seat) => {
    const existing = map.get(seat.tableId) ?? [];
    existing.push(seat);
    map.set(seat.tableId, existing);
  });

  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([tableId, tableSeats]) => ({
      tableId,
      tableSeats: tableSeats.sort((a, b) => a.seatId.localeCompare(b.seatId, undefined, { numeric: true })),
    }));
};
