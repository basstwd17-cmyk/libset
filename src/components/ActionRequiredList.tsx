import { SeatRecord } from '../types';
import { diffMinutes, toHumanElapsed } from '../utils/time';

interface Props {
  seats: SeatRecord[];
  onSelect: (seat: SeatRecord) => void;
}

export function ActionRequiredList({ seats, onSelect }: Props) {
  const required = seats
    .map((seat) => {
      const elapsed = diffMinutes(seat.awayStartTime);
      let level: string | null = null;

      if (seat.status === 'AWAY_DETECTED' && elapsed >= 60) level = '1차 경고 필요';
      if (seat.status === 'FIRST_WARNING_DONE' && elapsed >= 120) level = '2차 경고 필요';
      if (seat.status === 'SECOND_WARNING_DONE' && elapsed >= 120) level = '짐 수거 필요';

      return { seat, elapsed, level };
    })
    .filter((x): x is { seat: SeatRecord; elapsed: number; level: string } => Boolean(x.level))
    .sort((a, b) => +new Date(b.seat.updatedAt) - +new Date(a.seat.updatedAt));

  return (
    <section className="rounded-xl bg-white p-4 shadow-sm">
      <h2 className="mb-2 font-semibold">조치 필요 좌석</h2>
      {required.length === 0 ? (
        <p className="text-sm text-slate-500">현재 조치 필요 좌석이 없습니다.</p>
      ) : (
        <ul className="space-y-2">
          {required.map(({ seat, elapsed, level }) => (
            <li key={seat.seatId}>
              <button className="w-full rounded-md border border-slate-200 p-2 text-left hover:bg-slate-50" onClick={() => onSelect(seat)}>
                <p className="font-medium">{seat.displayName} · {level}</p>
                <p className="text-xs text-slate-600">경과: {toHumanElapsed(elapsed)} / 최근 수정: {new Date(seat.updatedAt).toLocaleTimeString('ko-KR', { hour12: false })}</p>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
