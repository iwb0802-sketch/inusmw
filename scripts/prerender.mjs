/**
 * 빌드 타임 프리렌더 (vite build 직후 실행)
 * - client/src/entry-server.tsx 를 SSR 번들로 빌드하고 renderToString 으로 각 라우트 본문을 만든다.
 * - 결과를 dist/public 의 HTML 템플릿(#root)에 주입한다. 가격·프로필·후기 수 등은 소스 데이터에서 빌드마다 자동 반영된다.
 * - 클라이언트(main.tsx)는 data-prerender 가 현재 경로와 같을 때만 hydrate 하고, 아니면 비워서 기존 방식(CSR)으로 렌더한다.
 * - 이 사이트는 단일 페이지(/)만 프리렌더하고, canonical 등 head 는 index.html 의 기존 값을 그대로 둔다.
 * - 어떤 단계에서 실패해도 빌드를 실패시키지 않고 기존(비프리렌더) HTML 을 그대로 둔다.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = process.env.PRERENDER_OUT ? path.resolve(process.env.PRERENDER_OUT) : path.join(ROOT, "dist/public");
const SSR_DIR = path.join(ROOT, ".prerender-ssr");
const ROUTES = ["/"];
const EMPTY_ROOT = '<div id="root"></div>';

const fileFor = (route) => (route === "/" ? path.join(OUT, "index.html") : path.join(OUT, "_seo", `${route.slice(1)}.html`));

async function main() {
  const indexPath = path.join(OUT, "index.html");
  if (!fs.existsSync(indexPath)) return console.warn("[prerender] dist/public/index.html 없음 - 건너뜀");

  // 1) 프리렌더하지 않는 경로(/card, /test, /guide 등)가 쓰는 깨끗한 SPA 셸. 항상 먼저 만든다.
  fs.mkdirSync(path.join(OUT, "_seo"), { recursive: true });
  const shell = fs.readFileSync(indexPath, "utf-8");
  fs.writeFileSync(path.join(OUT, "_seo", "shell.html"), shell, "utf-8");

  // 가격 phase: 빌드된 index.html 의 data-price-phase 와 같은 값으로 본문을 렌더한다(전환 후 재빌드 시 2027가가 초기 HTML에 들어감).
  const phaseAttr = (fs.readFileSync(indexPath, "utf-8").match(/<html[^>]*\sdata-price-phase="(pre|post)"/i) || [])[1];
  globalThis.__PRICE_PHASE__ = phaseAttr === "post" ? "post" : "pre";
  console.log(`[prerender] price phase = ${globalThis.__PRICE_PHASE__}`);

  // 2) SSR 번들
  const { build } = await import("vite");
  const log = console.log;
  await build({
    configFile: path.join(ROOT, "vite.config.ts"),
    logLevel: "warn",
    build: { ssr: "src/entry-server.tsx", outDir: SSR_DIR, emptyOutDir: true, minify: false },
  });
  const mod = await import(pathToFileURL(path.join(SSR_DIR, "entry-server.js")).href);

  // 3) 라우트별 렌더 + 주입
  let ok = 0;
  for (const route of ROUTES) {
    try {
      const file = fileFor(route);
      let html = fs.readFileSync(file, "utf-8");
      if (!html.includes(EMPTY_ROOT)) throw new Error("빈 #root 템플릿을 찾지 못함");
      const body = mod.render(route);
      if (!body || body.length < 2000) throw new Error(`렌더 결과가 비정상적으로 짧음(${body?.length})`);
      html = html.replace(EMPTY_ROOT, () => `<div id="root" data-prerender="${route}">${body}</div>`);
      fs.writeFileSync(file, html, "utf-8");
      ok++;
      log(`[prerender] ${route} OK (${(body.length / 1024).toFixed(0)}KB)`);
    } catch (e) {
      console.warn(`[prerender] ${route} 실패 - 기존 HTML 유지:`, e?.message || e);
    }
  }
  log(`[prerender] ${ok}/${ROUTES.length} 라우트 완료`);
}

main()
  .catch((e) => console.warn("[prerender] 중단 - 기존 HTML 유지:", e?.message || e))
  .finally(() => {
    try {
      fs.rmSync(SSR_DIR, { recursive: true, force: true });
    } catch {}
    process.exit(0);
  });
