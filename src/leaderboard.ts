import { GameServer } from "@agent8/gameserver";

interface ScoreEntry {
  __id: string;
  account: string;
  nickname: string;
  score: number;
  stage: number;
  createdAt: number;
}

let server: GameServer | null = null;
let connected = false;

export async function connect(): Promise<boolean> {
  try {
    server = GameServer.getInstance();
    connected = await server.connect();
    return connected;
  } catch (e) {
    console.warn("GameServer connection failed:", e);
    connected = false;
    return false;
  }
}

export function getAccount(): string {
  return server?.account || "";
}

export async function submitScore(
  score: number,
  nickname: string,
  stage: number
): Promise<any> {
  if (!server || !connected) throw new Error("Not connected to server.");
  return server.remoteFunction("submitScore", [score, nickname, stage]);
}

export async function getTopRankings(): Promise<ScoreEntry[]> {
  if (!server || !connected) return [];
  return (await server.remoteFunction("getTopRankings")) as ScoreEntry[];
}

export async function getMyBestRank(): Promise<{
  bestEntry: ScoreEntry | null;
  rank: number;
}> {
  if (!server || !connected) return { bestEntry: null, rank: -1 };
  return server.remoteFunction("getMyBestRank") as Promise<{
    bestEntry: ScoreEntry | null;
    rank: number;
  }>;
}

export function isConnected(): boolean {
  return connected;
}
