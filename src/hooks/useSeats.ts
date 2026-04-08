import { useEffect, useMemo, useState } from 'react';
import { createInitialSeats } from '../constants';
import { seatRepository } from '../services/storage';
import { AppFilters, SeatRecord, SeatStatus } from '../types';
import { diffMinutes } from '../utils/time';

const defaultFilters: AppFilters = {
  query: '',
  status: 'ALL',
  onlyNeedsAction: false,
  onlyNonEmpty: false,
  sortByRecent: true,
};

export const useSeats = () => {
  const [seats, setSeats] = useState<SeatRecord[]>(() => seatRepository.loadSeats());
  const [filters, setFilters] = useState<AppFilters>(defaultFilters);
  const [nowTick, setNowTick] = useState(Date.now());

  useEffect(() => {
    const t = setInterval(() => setNowTick(Date.now()), 30000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const withElapsed = seats.map((seat) => ({
      ...seat,
      elapsedMinutes: diffMinutes(seat.awayStartTime),
    }));
    seatRepository.saveSeats(withElapsed);
  }, [seats, nowTick]);

  const updateSeat = (seatId: string, patch: Partial<SeatRecord>) => {
    setSeats((prev) =>
      prev.map((seat) =>
        seat.seatId === seatId
          ? {
              ...seat,
              ...patch,
              elapsedMinutes: diffMinutes(patch.awayStartTime ?? seat.awayStartTime),
              updatedAt: new Date().toISOString(),
            }
          : seat,
      ),
    );
  };

  const setSeatStatus = (seatId: string, status: SeatStatus, workerName?: string) => {
    const now = new Date().toISOString();
    const patch: Partial<SeatRecord> = { status, workerName };

    if (status === 'AWAY_DETECTED') patch.awayStartTime = now;
    if (status === 'FIRST_WARNING_DONE') patch.firstWarningTime = now;
    if (status === 'SECOND_WARNING_DONE') patch.secondWarningTime = now;
    if (status === 'COLLECTED') patch.collectedTime = now;
    if (status === 'EMPTY') {
      Object.assign(patch, {
        awayStartTime: undefined,
        firstWarningTime: undefined,
        secondWarningTime: undefined,
        collectedTime: undefined,
        memo: undefined,
        workerName: undefined,
        occupantNote: undefined,
      });
    }

    updateSeat(seatId, patch);
  };

  const resetAll = (archive: boolean) => {
    if (archive) seatRepository.archiveToday(seats);
    setSeats(createInitialSeats());
  };

  const filteredSeats = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    let result = [...seats];

    if (q) {
      result = result.filter((s) => s.displayName.toLowerCase().includes(q));
    }

    if (filters.status !== 'ALL') {
      result = result.filter((s) => s.status === filters.status);
    }

    if (filters.onlyNeedsAction) {
      result = result.filter((s) => {
        const e = diffMinutes(s.awayStartTime);
        return (
          (s.status === 'AWAY_DETECTED' && e >= 60) ||
          (s.status === 'FIRST_WARNING_DONE' && e >= 120) ||
          (s.status === 'SECOND_WARNING_DONE' && e >= 120)
        );
      });
    }

    if (filters.onlyNonEmpty) {
      result = result.filter((s) => s.status !== 'EMPTY');
    }

    if (filters.sortByRecent) {
      result.sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt));
    }

    return result;
  }, [filters, seats, nowTick]);

  return {
    seats,
    filteredSeats,
    filters,
    setFilters,
    updateSeat,
    setSeatStatus,
    resetAll,
    nowTick,
  };
};
