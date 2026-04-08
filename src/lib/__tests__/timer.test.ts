import { describe, it, expect } from 'vitest';
import {
  createSnapshot,
  tick,
  start,
  pause,
  reset,
  formatTime,
  progressPercent,
} from '../use-timer';

describe('timer pure functions', () => {
  it('creates an idle snapshot', () => {
    const s = createSnapshot(300, 0, 'idle');
    expect(s.state).toBe('idle');
    expect(s.totalSeconds).toBe(300);
    expect(s.remainingSeconds).toBe(300);
    expect(s.elapsedSeconds).toBe(0);
  });

  it('ticks a running timer', () => {
    const s = createSnapshot(300, 0, 'running');
    const after = tick(s);
    expect(after.elapsedSeconds).toBe(1);
    expect(after.remainingSeconds).toBe(299);
    expect(after.state).toBe('running');
  });

  it('does not tick a paused timer', () => {
    const s = createSnapshot(300, 100, 'paused');
    const after = tick(s);
    expect(after.elapsedSeconds).toBe(100);
  });

  it('completes when elapsed reaches total', () => {
    const s = createSnapshot(300, 299, 'running');
    const after = tick(s);
    expect(after.state).toBe('completed');
    expect(after.remainingSeconds).toBe(0);
    expect(after.elapsedSeconds).toBe(300);
  });

  it('starts an idle timer', () => {
    const s = createSnapshot(300, 0, 'idle');
    const after = start(s);
    expect(after.state).toBe('running');
  });

  it('resumes a paused timer', () => {
    const s = createSnapshot(300, 100, 'paused');
    const after = start(s);
    expect(after.state).toBe('running');
    expect(after.elapsedSeconds).toBe(100);
  });

  it('does not start a completed timer', () => {
    const s = createSnapshot(300, 300, 'completed');
    const after = start(s);
    expect(after.state).toBe('completed');
  });

  it('pauses a running timer', () => {
    const s = createSnapshot(300, 50, 'running');
    const after = pause(s);
    expect(after.state).toBe('paused');
    expect(after.elapsedSeconds).toBe(50);
  });

  it('does not pause a non-running timer', () => {
    const s = createSnapshot(300, 50, 'idle');
    const after = pause(s);
    expect(after.state).toBe('idle');
  });

  it('resets to idle', () => {
    const s = reset(600);
    expect(s.state).toBe('idle');
    expect(s.totalSeconds).toBe(600);
    expect(s.elapsedSeconds).toBe(0);
  });

  it('formats time correctly', () => {
    expect(formatTime(0)).toBe('00:00');
    expect(formatTime(65)).toBe('01:05');
    expect(formatTime(600)).toBe('10:00');
    expect(formatTime(3599)).toBe('59:59');
  });

  it('calculates progress percent', () => {
    const s = createSnapshot(100, 25, 'running');
    expect(progressPercent(s)).toBe(25);
  });

  it('returns 0 progress for zero total', () => {
    const s = createSnapshot(0, 0, 'idle');
    expect(progressPercent(s)).toBe(0);
  });
});
