describe('Server', () => {
  test('ping returns pong', async (server) => {
    const result = await server.ping();
    expect(result).toBe('pong');
  });

  test('getMyAccount returns account', async (server) => {
    const result = await server.getMyAccount();
    expect(result).toBeTruthy();
  });

  test('connect changes user', async (server) => {
    server.connect({ account: 'user-alice' });
    const account = await server.getMyAccount();
    expect(account).toBe('user-alice');
  });

  test('submitScore adds a ranking entry', async (server) => {
    server.connect({ account: 'user-bob' });
    const entry = await server.submitScore(5000, 'Bob', 12);
    expect(entry.score).toBe(5000);
    expect(entry.nickname).toBe('Bob');
    expect(entry.stage).toBe(12);
  });

  test('submitScore rejects invalid score', async (server) => {
    server.connect({ account: 'user-bob' });
    try {
      await server.submitScore(-1, 'Bob', 1);
      expect(false).toBe(true);
    } catch (e: any) {
      expect(e.message).toBe('Invalid score.');
    }
  });

  test('submitScore rejects empty nickname', async (server) => {
    server.connect({ account: 'user-bob' });
    try {
      await server.submitScore(100, '', 1);
      expect(false).toBe(true);
    } catch (e: any) {
      expect(e.message).toBe('Nickname must be between 1 and 15 characters.');
    }
  });

  test('getTopRankings returns sorted scores', async (server) => {
    server.connect({ account: 'user-charlie' });
    await server.submitScore(3000, 'Charlie', 8);
    server.connect({ account: 'user-dave' });
    await server.submitScore(7000, 'Dave', 15);

    const top = await server.getTopRankings();
    expect(top.length).toBeGreaterThanOrEqual(2);
    expect(top[0].score).toBe(7000);
  });

  test('getMyBestRank returns correct rank', async (server) => {
    server.connect({ account: 'user-eve' });
    const result = await server.getMyBestRank();
    expect(result.bestEntry).toBeNull();
    expect(result.rank).toBe(-1);

    await server.submitScore(100, 'Eve', 3);
    const after = await server.getMyBestRank();
    expect(after.bestEntry).toBeTruthy();
    expect(after.bestEntry.score).toBe(100);
    expect(after.rank).toBeGreaterThan(0);
  });
});
