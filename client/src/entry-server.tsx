// 빌드 타임 프리렌더 전용 엔트리(브라우저 번들에는 포함되지 않는다).
import { renderToString } from "react-dom/server";
import { AppTree } from "./App";

export function render(route: string): string {
  return renderToString(<AppTree ssrPath={route} />);
}
