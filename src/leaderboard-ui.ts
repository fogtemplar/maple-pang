import {
  connect,
  submitScore,
  getTopRankings,
  getMyBestRank,
  isConnected,
  getAccount,
} from "./leaderboard";

interface ScoreEntry {
  __id: string;
  account: string;
  nickname: string;
  score: number;
  stage: number;
  createdAt: number;
}

let dialogEl: HTMLDivElement | null = null;
let pendingScore: number | null = null;
let pendingStage: number | null = null;

function createDialog(): HTMLDivElement {
  const el = document.createElement("div");
  el.id = "leaderboardDialog";
  el.className = "lb-overlay hidden";
  el.innerHTML = `
    <div class="lb-card">
      <div class="lb-header">
        <h2>Leaderboard</h2>
        <button class="lb-close" aria-label="Close">&times;</button>
      </div>
      <div class="lb-submit hidden" id="lbSubmitSection">
        <p class="lb-submit-title">Submit Your Score</p>
        <div class="lb-score-display" id="lbScoreDisplay"></div>
        <input
          type="text"
          id="lbNicknameInput"
          class="lb-input"
          placeholder="Enter your nickname"
          maxlength="15"
        />
        <p class="lb-error hidden" id="lbError"></p>
        <button id="lbSubmitBtn" class="lb-btn lb-btn-primary">Submit Score</button>
      </div>
      <div class="lb-loading hidden" id="lbLoading">Loading...</div>
      <div class="lb-ranks hidden" id="lbRanks">
        <div class="lb-rank-list" id="lbRankList"></div>
        <div class="lb-my-rank hidden" id="lbMyRankSection">
          <p>Your Best</p>
          <div class="lb-my-rank-card" id="lbMyRankCard"></div>
        </div>
      </div>
      <button id="lbPlayAgainBtn" class="lb-btn lb-btn-secondary">Play Again</button>
    </div>
  `;
  document.body.appendChild(el);
  return el;
}

function getEl(id: string): HTMLElement | null {
  return dialogEl?.querySelector(`#${id}`) || null;
}

function renderRankItem(
  entry: ScoreEntry,
  index: number,
  isMine: boolean
): string {
  const cls = isMine ? "lb-rank-item mine" : "lb-rank-item";
  return `
    <div class="${cls}">
      <span class="lb-rank-pos">#${index + 1}</span>
      <span class="lb-rank-name">${escapeHtml(entry.nickname)}</span>
      <span class="lb-rank-stage">Stage ${entry.stage}</span>
      <span class="lb-rank-score">${entry.score.toLocaleString()}</span>
    </div>
  `;
}

function escapeHtml(text: string): string {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function showLoading() {
  const loading = getEl("lbLoading");
  const ranks = getEl("lbRanks");
  const submit = getEl("lbSubmitSection");
  if (loading) loading.classList.remove("hidden");
  if (ranks) ranks.classList.add("hidden");
  if (submit) submit.classList.add("hidden");
}

function hideLoading() {
  getEl("lbLoading")?.classList.add("hidden");
}

async function loadRankings() {
  showLoading();
  try {
    const [topRanks, myRank] = await Promise.all([
      getTopRankings(),
      getMyBestRank(),
    ]);

    const listEl = getEl("lbRankList");
    if (listEl) {
      if (topRanks.length === 0) {
        listEl.innerHTML =
          '<p class="lb-empty">No scores yet. Be the first!</p>';
      } else {
        listEl.innerHTML = topRanks
          .map((entry, i) =>
            renderRankItem(
              entry,
              i,
              entry.account === (window as any).__leaderboardAccount
            )
          )
          .join("");
      }
    }

    const mySection = getEl("lbMyRankSection");
    const myCard = getEl("lbMyRankCard");
    if (
      myRank.bestEntry &&
      mySection &&
      myCard &&
      topRanks.find(
        (e) => e.account === (window as any).__leaderboardAccount
      ) === undefined
    ) {
      mySection.classList.remove("hidden");
      myCard.innerHTML = renderRankItem(myRank.bestEntry, myRank.rank - 1, true);
    }

    getEl("lbRanks")?.classList.remove("hidden");
  } catch (e) {
    console.error("Failed to load rankings:", e);
  } finally {
    hideLoading();
  }
}

async function handleSubmit() {
  const input = getEl("lbNicknameInput") as HTMLInputElement | null;
  const error = getEl("lbError");
  const btn = getEl("lbSubmitBtn") as HTMLButtonElement | null;
  const nickname = input?.value.trim() || "";

  if (!nickname) {
    if (error) {
      error.textContent = "Please enter a nickname.";
      error.classList.remove("hidden");
    }
    return;
  }
  if (nickname.length > 15) {
    if (error) {
      error.textContent = "Nickname must be 15 characters or fewer.";
      error.classList.remove("hidden");
    }
    return;
  }

  if (btn) {
    btn.disabled = true;
    btn.textContent = "Submitting...";
  }
  if (error) error.classList.add("hidden");

  try {
    await submitScore(pendingScore!, nickname, pendingStage!);
    pendingScore = null;
    pendingStage = null;
    getEl("lbSubmitSection")?.classList.add("hidden");
    await loadRankings();
  } catch (e: any) {
    if (error) {
      error.textContent = e.message || "Failed to submit score.";
      error.classList.remove("hidden");
    }
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "Submit Score";
    }
  }
}

export function showLeaderboard(score?: number, stage?: number) {
  if (!dialogEl) {
    dialogEl = createDialog();

    getEl("lbClose")?.addEventListener("click", hideLeaderboard);
    getEl("lbPlayAgainBtn")?.addEventListener("click", () => {
      hideLeaderboard();
      (window as any).__leaderboardRetry?.();
    });
    getEl("lbSubmitBtn")?.addEventListener("click", handleSubmit);

    dialogEl.addEventListener("click", (e) => {
      if (e.target === dialogEl) hideLeaderboard();
    });
  }

  pendingScore = score ?? null;
  pendingStage = stage ?? null;

  if (pendingScore !== null) {
    const display = getEl("lbScoreDisplay");
    if (display) {
      display.textContent = `Score: ${pendingScore.toLocaleString()} | Stage: ${pendingStage}`;
    }
    getEl("lbSubmitSection")?.classList.remove("hidden");
  } else {
    getEl("lbSubmitSection")?.classList.add("hidden");
  }

  dialogEl.classList.remove("hidden");

  if (isConnected()) {
    loadRankings();
  } else {
    showLoading();
    connect().then((ok) => {
      if (ok) {
        (window as any).__leaderboardAccount = getAccount();
        loadRankings();
      } else {
        hideLoading();
        getEl("lbRanks")?.classList.remove("hidden");
        const list = getEl("lbRankList");
        if (list) {
          list.innerHTML =
            '<p class="lb-empty">Could not connect to the server. Please try again later.</p>';
        }
      }
    });
  }
}

export function hideLeaderboard() {
  dialogEl?.classList.add("hidden");
}

(window as any).showLeaderboard = showLeaderboard;
(window as any).hideLeaderboard = hideLeaderboard;
