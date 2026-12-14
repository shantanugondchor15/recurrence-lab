/**
 * Tower of Hanoi
 * T(1) = 1, T(n) = 2T(n-1) + 1 => T(n) = 2^n - 1
 */

export function getHanoiMinMoves(n) {
  if (n < 1) return 0n;
  return (2n ** BigInt(n)) - 1n;
}

export function generateHanoiMoves(n, source = 'A', target = 'C', auxiliary = 'B') {
  if (n <= 0) return [];
  const moves = [];

  function solve(count, from, to, aux) {
    if (count === 1) {
      moves.push({ disk: 1, from, to });
      return;
    }
    solve(count - 1, from, aux, to);
    moves.push({ disk: count, from, to });
    solve(count - 1, aux, to, from);
  }

  solve(n, source, target, auxiliary);
  return moves;
}

export function validateHanoiMove(pegs, disk, from, to) {
  const fromPeg = pegs[from];
  const toPeg = pegs[to];
  if (!fromPeg || fromPeg.length === 0) return { valid: false, error: `Peg ${from} is empty` };
  const topDisk = fromPeg[fromPeg.length - 1];
  if (topDisk !== disk) return { valid: false, error: `Disk ${disk} is not at top of peg ${from}` };
  if (toPeg.length > 0 && toPeg[toPeg.length - 1] < disk) {
    return { valid: false, error: `Cannot place larger disk ${disk} on smaller disk ${toPeg[toPeg.length - 1]}` };
  }
  return { valid: true };
}
