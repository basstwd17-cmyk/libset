import { STATUS_LABEL } from '../constants';
import { SeatRecord } from '../types';
import { formatDateTime, toHumanElapsed } from '../utils/time';

interface Props {
  seat?: SeatRecord;
  onStatus: (seatId: string, action: SeatRecord['status'], workerName?: string) => void;
  onPatch: (seatId: string, patch: Partial<SeatRecord>) => void;
}

export function SeatDetailPanel({ seat, onStatus, onPatch }: Props) {
  if (!seat) {
    return <aside className="rounded-xl bg-white p-4 shadow-sm">좌석을 선택하면 상세 정보가 표시됩니다.</aside>;
  }

  return (
    <aside className="rounded-xl bg-white p-4 shadow-sm">
      <h3 className="text-lg font-semibold">{seat.displayName} 상세</h3>
      <p className="text-sm text-slate-500">현재 상태: {STATUS_LABEL[seat.status]}</p>

      <div className="mt-3 space-y-1 text-sm">
        <p>자리비움 시작: {formatDateTime(seat.awayStartTime)}</p>
        <p>총 경과: {toHumanElapsed(seat.elapsedMinutes)}</p>
        <p>1차 경고: {formatDateTime(seat.firstWarningTime)}</p>
        <p>2차 경고: {formatDateTime(seat.secondWarningTime)}</p>
        <p>짐 수거: {formatDateTime(seat.collectedTime)}</p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <ActionButton label="비어 있음" onClick={() => onStatus(seat.seatId, 'EMPTY')} />
        <ActionButton label="사용 중" onClick={() => onStatus(seat.seatId, 'IN_USE')} />
        <ActionButton label="자리비움 감지" onClick={() => onStatus(seat.seatId, 'AWAY_DETECTED')} />
        <ActionButton label="1차 경고 기록" onClick={() => onStatus(seat.seatId, 'FIRST_WARNING_DONE')} />
        <ActionButton label="2차 경고 기록" onClick={() => onStatus(seat.seatId, 'SECOND_WARNING_DONE')} />
        <ActionButton label="짐 수거 완료" onClick={() => onStatus(seat.seatId, 'COLLECTED')} />
      </div>

      <input
        className="mt-4 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
        placeholder="근로학생 이름/이니셜"
        value={seat.workerName ?? ''}
        onChange={(e) => onPatch(seat.seatId, { workerName: e.target.value })}
      />
      <textarea
        className="mt-2 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
        rows={4}
        placeholder="메모"
        value={seat.memo ?? ''}
        onChange={(e) => onPatch(seat.seatId, { memo: e.target.value })}
      />
      <button
        className="mt-2 w-full rounded-md bg-slate-800 px-3 py-2 text-sm text-white"
        onClick={() => onPatch(seat.seatId, { memo: seat.memo, workerName: seat.workerName })}
      >
        메모 저장
      </button>
    </aside>
  );
}

function ActionButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button className="rounded-md border border-slate-300 px-2 py-2 hover:bg-slate-100" onClick={onClick}>
      {label}
    </button>
  );
}
