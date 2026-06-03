function maximizeImpact(tasks, capacity) {
  const n = tasks.length;

  const dp = Array(n + 1)
    .fill(null)
    .map(() => Array(capacity + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const duration = tasks[i - 1].Duration;
    const impact = tasks[i - 1].Impact;

    for (let h = 0; h <= capacity; h++) {
      if (duration <= h) {
        dp[i][h] = Math.max(dp[i - 1][h], dp[i - 1][h - duration] + impact);
      } else {
        dp[i][h] = dp[i - 1][h];
      }
    }
  }

  let h = capacity;
  const selectedTasks = [];

  for (let i = n; i > 0; i--) {
    if (dp[i][h] !== dp[i - 1][h]) {
      selectedTasks.push(tasks[i - 1]);
      h -= tasks[i - 1].Duration;
    }
  }

  return {
    totalImpact: dp[n][capacity],
    selectedTasks: selectedTasks.reverse(),
  };
}

module.exports = {
  maximizeImpact,
};
