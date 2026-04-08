import { createInitialSeats } from '../constants';
import { SeatRecord } from '../types';

const STORAGE_KEY = 'library-seat-manager/v1/seats';
const DAILY_LOG_KEY = 'library-seat-manager/v1/logs';

export interface SeatRepository {
  loadSeats(): SeatRecord[];
  saveSeats(seats: SeatRecord[]): void;
  archiveToday(seats: SeatRecord[]): void;
}

export class LocalStorageSeatRepository implements SeatRepository {
  loadSeats(): SeatRecord[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialSeats();
    try {
      return JSON.parse(raw) as SeatRecord[];
    } catch {
      return createInitialSeats();
    }
  }

  saveSeats(seats: SeatRecord[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seats));
  }

  archiveToday(seats: SeatRecord[]): void {
    const raw = localStorage.getItem(DAILY_LOG_KEY);
    const logs = raw ? (JSON.parse(raw) as Array<{ date: string; seats: SeatRecord[] }>) : [];
    logs.unshift({ date: new Date().toISOString(), seats });
    localStorage.setItem(DAILY_LOG_KEY, JSON.stringify(logs.slice(0, 30)));
  }
}

export const seatRepository: SeatRepository = new LocalStorageSeatRepository();
