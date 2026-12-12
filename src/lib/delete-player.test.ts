// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { useSession } from './store';
import { computeStats } from './stats';
import { DELETED_PLAYER_NAME, playerName } from './players';
import type { Game, Player, Round } from './types';

const player = (id: string): Player => ({ id, name: id.toUpperCase(), status: 'active', bonus: 0 });

const game = (id: string, a: [string, string], b: [string, string], recorded: boolean): Game => ({
  id,
  court: 1,
  recorded,
  teamA: { playerIds: a, score: 15 },
  teamB: { playerIds: b, score: 9 },
});

function seed(rounds: Round[]) {
  useSession.setState({
    status: 'running',
    players: ['a', 'b', 'c', 'd', 'e'].map(player),
    rounds,
  });
}

describe('deletePlayer', () => {
  beforeEach(() => localStorage.clear());

  it('removes a player who has played; their games stay and still count for others', () => {
    seed([
      {
        id: 'r1',
        number: 1,
        createdAt: 0,
        restingPlayerIds: ['e'],
        games: [game('g1', ['a', 'b'], ['c', 'd'], true)],
      },
    ]);
    expect(useSession.getState().deletePlayer('a')).toEqual({ ok: true });
    const { players, rounds } = useSession.getState();
    expect(players.map((p) => p.id)).toEqual(['b', 'c', 'd', 'e']);
    expect(rounds[0]!.games[0]!.teamA.playerIds).toEqual(['a', 'b']);
    expect(playerName('a', players)).toBe(DELETED_PLAYER_NAME);
    const b = computeStats(players, rounds).find((s) => s.playerId === 'b')!;
    expect(b.pointsScored).toBe(15);
  });

  it('refuses while the player is on a court whose score is not saved', () => {
    seed([
      {
        id: 'r1',
        number: 1,
        createdAt: 0,
        restingPlayerIds: ['e'],
        games: [game('g1', ['a', 'b'], ['c', 'd'], false)],
      },
    ]);
    expect(useSession.getState().deletePlayer('c')).toEqual({ ok: false, reason: 'on-court' });
    expect(useSession.getState().players).toHaveLength(5);
  });

  it('drops a resting player from the round still being played', () => {
    seed([
      {
        id: 'r1',
        number: 1,
        createdAt: 0,
        restingPlayerIds: ['e'],
        games: [game('g1', ['a', 'b'], ['c', 'd'], false)],
      },
    ]);
    expect(useSession.getState().deletePlayer('e')).toEqual({ ok: true });
    expect(useSession.getState().rounds[0]!.restingPlayerIds).toEqual([]);
  });

  it('keeps a finished round untouched, rests included', () => {
    seed([
      {
        id: 'r1',
        number: 1,
        createdAt: 0,
        restingPlayerIds: ['e'],
        games: [game('g1', ['a', 'b'], ['c', 'd'], true)],
      },
    ]);
    useSession.getState().deletePlayer('e');
    expect(useSession.getState().rounds[0]!.restingPlayerIds).toEqual(['e']);
  });
});
