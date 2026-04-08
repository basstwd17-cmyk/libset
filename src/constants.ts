import { SeatRecord, SeatStatus } from './types';

export const STATUS_LABEL: Record<SeatStatus, string> = {
  EMPTY: '비어 있음',
  IN_USE: '사용 중',
  AWAY_DETECTED: '자리비움 감지',
  FIRST_WARNING_DONE: '1차 경고 완료',
  SECOND_WARNING_DONE: '2차 경고 완료',
  COLLECTED: '짐 수거 완료',
};

export const STATUS_COLOR: Record<SeatStatus, string> = {
  EMPTY: 'bg-slate-300 text-slate-800',
  IN_USE: 'bg-blue-200 text-blue-900',
  AWAY_DETECTED: 'bg-yellow-200 text-yellow-900',
  FIRST_WARNING_DONE: 'bg-orange-300 text-orange-950',
  SECOND_WARNING_DONE: 'bg-red-300 text-red-950',
  COLLECTED: 'bg-violet-300 text-violet-950',
};

const LEFT_ROWS = ['A', 'B', 'C', 'D'];
const LEFT_COLS = ['1', '2', '3'];

const makeSeat = (
  seatId: string,
  tableId: string,
  zone: 'LEFT' | 'RIGHT',
  now: string,
): SeatRecord => ({
  seatId,
  zone,
  tableId,
  displayName: seatId,
  status: 'EMPTY',
  elapsedMinutes: 0,
  updatedAt: now,
});

export const createInitialSeats = (): SeatRecord[] => {
  const now = new Date().toISOString();
  const seats: SeatRecord[] = [];

  LEFT_ROWS.forEach((row) => {
    LEFT_COLS.forEach((col) => {
      const tableId = `${row}${col}`;
      for (let i = 1; i <= 6; i += 1) {
        seats.push(makeSeat(`${tableId}-${i}`, tableId, 'LEFT', now));
      }
    });
  });

  for (let i = 1; i <= 10; i += 1) {
    const tableId = `R${i}`;
    seats.push(makeSeat(tableId, tableId, 'RIGHT', now));
  }

  return seats;
};
