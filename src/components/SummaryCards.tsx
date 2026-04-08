import { SeatRecord } from '../types';
import { diffMinutes } from '../utils/time';

interface Props {
  seats: SeatRecord[];
  now: number;
}

export function SummaryCards({ seats, now }: Props) {
  const todayHandled = seats.filter((s) => s.updatedAt.slice(0, 10) === new Date(now).toISOString().slice(0, 10)).length;
  const needsWarning = seats.filter((s) => {
    const e = diffMinutes(s.awayStartTime);
    return (s.status === 'AWAY_DETECTED' && e >= 60) || (s.status !== 'EMPTY' && e >= 120);
  }).length;

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      <Card title="현재 시각" value={new Date(now).toLocaleString('ko-KR', { hour12: false })} />
      <Card title="오늘 처리 건수" value={`${todayHandled}건`} />
      <Card title="경고 필요 좌석" value={`${needsWarning}석`} />
    </div>
  );
}

function Card({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-1 text-xl font-semibold text-slate-800">{value}</p>
    </div>
  );
}
