// Timer logic — pure functions extracted for testability.
// The React hook wraps these in useState/useEffect.

export type TimerState = 'idle' | 'running' | 'paused' | 'completed';

export interface TimerSnapshot {
  state: TimerState;
  totalSeconds: number;
  remainingSeconds: number;
  elapsedSeconds: number;
}

export function createSnapshot(
  totalSeconds: number,
  elapsedSeconds: number,
  state: TimerState,
): TimerSnapshot {
  const remaining = Math.max(0, totalSeconds - elapsedSeconds);
  const actualState = remaining <= 0 && state === 'running' ? 'completed' : state;
  return {
    state: actualState,
    totalSeconds,
    remainingSeconds: remaining,
    elapsedSeconds: Math.min(elapsedSeconds, totalSeconds),
  };
}

export function tick(snapshot: TimerSnapshot): TimerSnapshot {
  if (snapshot.state !== 'running') return snapshot;
  return createSnapshot(snapshot.totalSeconds, snapshot.elapsedSeconds + 1, 'running');
}

export function start(snapshot: TimerSnapshot): TimerSnapshot {
  if (snapshot.state === 'completed') return snapshot;
  return createSnapshot(snapshot.totalSeconds, snapshot.elapsedSeconds, 'running');
}

export function pause(snapshot: TimerSnapshot): TimerSnapshot {
  if (snapshot.state !== 'running') return snapshot;
  return createSnapshot(snapshot.totalSeconds, snapshot.elapsedSeconds, 'paused');
}

export function reset(totalSeconds: number): TimerSnapshot {
  return createSnapshot(totalSeconds, 0, 'idle');
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function progressPercent(snapshot: TimerSnapshot): number {
  if (snapshot.totalSeconds === 0) return 0;
  return (snapshot.elapsedSeconds / snapshot.totalSeconds) * 100;
}
