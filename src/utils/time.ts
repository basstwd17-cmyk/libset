export const toHumanElapsed = (minutes: number): string => {
  if (!minutes || minutes < 0) return '0분';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}분`;
  return `${h}시간 ${m}분`;
};

export const diffMinutes = (iso?: string): number => {
  if (!iso) return 0;
  const ms = Date.now() - new Date(iso).getTime();
  return Math.max(0, Math.floor(ms / 60000));
};

export const formatDateTime = (iso?: string): string => {
  if (!iso) return '-';
  const d = new Date(iso);
  return d.toLocaleString('ko-KR', { hour12: false });
};
