/**
 * Agent8 GameServer - Maple Pang Leaderboard
 *
 * Install types: npm install -D @agent8/gameserver-node
 * Types are automatically available: $global, $sender, $room, $asset
 */

export class Server {
  async ping(): Promise<string> {
    return 'pong';
  }

  async getMyAccount(): Promise<string> {
    return $sender.account;
  }

  async updateScore(points: number): Promise<number> {
    const myState = await $global.getMyState();
    const newScore = (myState.score || 0) + points;
    await $global.updateMyState({ score: newScore });
    return newScore;
  }

  /**
   * Submits a new score to the leaderboard.
   * @param score The player's score.
   * @param nickname The player's nickname.
   * @param stage The stage the player reached.
   * @returns The newly created leaderboard entry.
   */
  async submitScore(score: number, nickname: string, stage: number): Promise<any> {
    if (typeof score !== "number" || score < 0) {
      throw new Error("Invalid score.");
    }
    if (
      typeof nickname !== "string" ||
      nickname.length < 1 ||
      nickname.length > 15
    ) {
      throw new Error("Nickname must be between 1 and 15 characters.");
    }

    const entry = {
      account: $sender.account,
      score,
      nickname,
      stage: typeof stage === "number" ? stage : 0,
      createdAt: Date.now(),
    };

    return await $global.addCollectionItem("rankings", entry);
  }

  /**
   * Retrieves the top 20 rankings.
   * @returns A list of the top 20 players.
   */
  async getTopRankings(): Promise<any[]> {
    return await $global.getCollectionItems("rankings", {
      orderBy: [{ field: "score", direction: "desc" as const }],
      limit: 20,
    });
  }

  /**
   * Retrieves the current player's best score and rank.
   * @returns The player's best score entry and their rank.
   */
  async getMyBestRank(): Promise<{ bestEntry: any | null; rank: number }> {
    const myRankings = await this.getMyAllRankings();

    if (myRankings.length === 0) {
      return { bestEntry: null, rank: -1 };
    }

    const bestEntry = myRankings[0];

    const higherRankCount = await $global.countCollectionItems("rankings", {
      filters: [{ field: "score", operator: ">" as const, value: bestEntry.score }],
    });

    return {
      bestEntry,
      rank: higherRankCount + 1,
    };
  }

  /**
   * Retrieves all rankings for the current player.
   * @returns All rankings for the current player sorted by score desc.
   */
  async getMyAllRankings(): Promise<any[]> {
    const myRankings = await $global.getCollectionItems("rankings", {
      filters: [{ field: "account", operator: "==" as const, value: $sender.account }],
    });

    return myRankings.sort((a, b) => b.score - a.score);
  }
}
