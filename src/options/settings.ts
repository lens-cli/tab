const HEARTBEAT_MIN = 5;
const HEARTBEAT_MAX = 60;
const HEARTBEAT_FALLBACK = 10;
const app = document.getElementById("app");
if (app) {
  app.innerHTML = `
    <header class="head">
      <div class="head-left">
        <svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="9" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="16" cy="16" r="2.6" fill="currentColor"/></svg>
        <h1>lens tab settings</h1>
      </div>
      <span class="version">v${chrome.runtime.getManifest().version}</span>
    </header>
    <main>
      <section class="card">
        <label class="row" for="debug-mode">
          <span class="row-main">
            <strong>debug logging</strong>
            <span class="muted">writes detailed messages to the extension console.</span>
          </span>
          <input type="checkbox" id="debug-mode" />
        </label>
      </section>
      <section class="card">
        <div class="row">
          <span class="row-main">
            <label for="heartbeat-interval"><strong>heartbeat interval</strong></label>
            <span class="muted">how often the indicator checks whether lens tab is still running (${HEARTBEAT_MIN} to ${HEARTBEAT_MAX}).</span>
          </span>
          <label class="field" for="heartbeat-interval">
            <input type="number" id="heartbeat-interval" min="${HEARTBEAT_MIN}" max="${HEARTBEAT_MAX}" />
            <span>seconds</span>
          </label>
        </div>
      </section>
    </main>
  `;
  bindDebugMode();
  bindHeartbeat();
};
function bindDebugMode(): void {
  const input = document.querySelector<HTMLInputElement>("#debug-mode");
  if (!input) return;
  void chrome.storage.local.get("debugMode").then(({ debugMode }) => {
    input.checked = Boolean(debugMode);
  },);
  input.addEventListener("change", () => {
    void chrome.storage.local.set({ debugMode: input.checked },);
  },);
};
function bindHeartbeat(): void {
  const input = document.querySelector<HTMLInputElement>("#heartbeat-interval");
  if (!input) return;
  void chrome.storage.local.get("heartbeatInterval").then((stored) => {
    input.value = String(clampHeartbeat(stored.heartbeatInterval));
  },);
  input.addEventListener("change", () => {
    input.value = String(clampHeartbeat(input.value));
    void chrome.storage.local.set({ heartbeatInterval: Number(input.value) },);
  },);
};
function clampHeartbeat(raw: unknown): number {
  const parsed = typeof raw === "number" ? raw : parseInt(String(raw ?? ""), 10);
  if (!Number.isFinite(parsed)) return HEARTBEAT_FALLBACK;
  return Math.min(HEARTBEAT_MAX, Math.max(HEARTBEAT_MIN, parsed));
};
