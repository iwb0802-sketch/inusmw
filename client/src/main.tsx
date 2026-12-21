import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { initBottomBarSync } from "./lib/bottomBarSync";
import { initLineGuard } from "./lib/lineGuard";

const rootEl = document.getElementById("root")!;
const normalizedPath = location.pathname.replace(/\/+$/, "") || "/";
const guardAllow = (p: string) => p === "/";

if (rootEl.hasChildNodes() && rootEl.getAttribute("data-prerender") === normalizedPath) {
  // 빌드 타임에 미리 렌더된 HTML 위에 그대로 hydrate (화면 재구성·깜빡임 없음).
  // 줄바꿈 보정(lineGuard)은 hydrate 가 끝난 뒤에 시작한다.
  initBottomBarSync();
  hydrateRoot(rootEl, <App onReady={() => initLineGuard(guardAllow)} />, {
    onRecoverableError: (err) => console.error("[hydrate]", err),
  });
} else {
  // 프리렌더 대상이 아닌 경로(404 등)에 프리렌더 HTML 이 내려온 경우를 대비해 비우고 기존 방식으로 렌더
  rootEl.textContent = "";
  createRoot(rootEl).render(<App />);
  initBottomBarSync();
  initLineGuard(guardAllow);
}
