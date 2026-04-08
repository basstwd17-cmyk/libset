export type SeatStatus =
  | 'EMPTY'
  | 'IN_USE'
  | 'AWAY_DETECTED'
  | 'FIRST_WARNING_DONE'
  | 'SECOND_WARNING_DONE'
  | 'COLLECTED';

export interface SeatRecord {
  seatId: string;
  zone: 'LEFT' | 'RIGHT';
  tableId: string;
  displayName: string;
  status: SeatStatus;
  occupantNote?: string;
  awayStartTime?: string;
  firstWarningTime?: string;
  secondWarningTime?: string;
  collectedTime?: string;
  elapsedMinutes: number;
  workerName?: string;
  memo?: string;
  updatedAt: string;
}

export interface AppFilters {
  query: string;
  status: 'ALL' | SeatStatus;
  onlyNeedsAction: boolean;
  onlyNonEmpty: boolean;
  sortByRecent: boolean;
}
