/**
 * Integer Partitions p(n)
 * p(4) = 5: [4], [3,1], [2,2], [2,1,1], [1,1,1,1]
 * Generating function: \prod_{k=1}^\infty \frac{1}{1-x^k}
 * Euler's Pentagonal Number recurrence or DP
 */

export function getPartitionCountDP(n) {
  if (n < 0) return 0n;
  if (n === 0) return 1n;

  // dp array of size n+1 with BigInt
  const dp = new Array(n + 1).fill(0n);
  dp[0] = 1n;

  for (let i = 1; i <= n; i++) {
    for (let j = i; j <= n; j++) {
      dp[j] += dp[j - i];
    }
  }

  return dp[n];
}

export function getPartitionDPTable(n) {
  // Returns DP table where dp[i][j] is partitions of j using parts <= i
  const table = [];
  const dp = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= n; i++) dp[i][0] = 1;

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
      if (j < i) {
        dp[i][j] = dp[i - 1][j];
      } else {
        dp[i][j] = dp[i - 1][j] + dp[i][j - i];
      }
    }
  }
  return dp;
}

export function generatePartitions(n) {
  if (n <= 0) return [];
  if (n > 50) return []; // safety limit for full expansion
  const results = [];

  function findPartitions(target, maxPart, current) {
    if (target === 0) {
      results.push([...current]);
      return;
    }
    for (let part = Math.min(target, maxPart); part >= 1; part--) {
      current.push(part);
      findPartitions(target - part, part, current);
      current.pop();
    }
  }

  findPartitions(n, n, []);
  return results;
}
