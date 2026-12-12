// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { APP_DEFAULTS, autoMaxPlayers, maxPlayersFor } from './defaults';
import { useSession } from './store';
import type { Player } from './types';

describe('max players', () => {
  it('defaults to full courts plus four resting', () => {
    expect(autoMaxPlayers(1)).toBe(8);
    expect(autoMaxPlayers(2)).toBe(12);
    expect(autoMaxPlayers(3)).toBe(16);
    expect(maxPlayersFor({ maxCourts: 4 })).toBe(20);
  });

  it('uses the host-set number when present, within bounds', () => {
    expect(maxPlayersFor({ maxCourts: 2, maxPlayers: 15 })).toBe(15);
    expect(maxPlayersFor({ maxCourts: 2, maxPlayers: 1 })).toBe(APP_DEFAULTS.minPlayers);
    expect(maxPlayersFor({ maxCourts: 2, maxPlayers: 500 })).toBe(APP_DEFAULTS.maxPlayers);
    expect(maxPlayersFor({ maxCourts: 12 })).toBe(52);
  });

  describe('store', () => {
    beforeEach(() => {
      localStorage.clear();
      useSession.getState().newSession();
    });

    const roster = (n: number): Player[] =>
      Array.from({ length: n }, (_, i) => ({
        id: `p${i}`,
        name: `P${i}`,
        status: 'active',
        bonus: 0,
      }));

    it('stops adding at courts × 4 + 4 and follows a court change', () => {
      useSession.getState().setConfig({ maxCourts: 2 });
      useSession.setState({ players: roster(12) });
      useSession.getState().addPlayer('Thirteen');
      expect(useSession.getState().players).toHaveLength(12);
      useSession.getState().setConfig({ maxCourts: 3 });
      useSession.getState().addPlayer('Thirteen');
      expect(useSession.getState().players).toHaveLength(13);
    });

    it('lets the host raise the limit, then go back to auto', () => {
      useSession.getState().setConfig({ maxCourts: 2, maxPlayers: 14 });
      useSession.setState({ players: roster(12) });
      useSession.getState().addPlayer('Thirteen');
      useSession.getState().addPlayer('Fourteen');
      useSession.getState().addPlayer('Fifteen');
      expect(useSession.getState().players).toHaveLength(14);
      useSession.getState().setConfig({ maxPlayers: undefined });
      expect('maxPlayers' in useSession.getState().config).toBe(false);
      expect(maxPlayersFor(useSession.getState().config)).toBe(12);
    });
  });
});
