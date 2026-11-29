/**
 * 2027 가격 조정 사전 안내 — 서비스 페이지 공용 컴포넌트
 *  - PriceNotice : 가격 섹션 상단의 안내 블록 (문구 + 카카오/전화 CTA)
 *  - PriceDelta  : 인상되는 상품의 현재 예약가 아래에 붙는 "2027.01 예정가 · 절약 금액"
 * 허브와 개별 사이트(클래식·재즈·뮤지컬)에서 같은 파일을 사용한다.
 */
import { PRICE_UPDATE_COPY as COPY, savingLabel, won, manwon } from "@/data/priceUpdate";

export type PUTheme = {
  accent: string;
  /** 본문(밝은) 텍스트 */
  text?: string;
  /** 보조 텍스트 */
  sub?: string;
  serif?: string;
  display?: string;
};

const SERIF = "'Noto Serif KR', 'Playfair Display', serif";
const DISPLAY = "'Playfair Display', 'Cormorant Garamond', serif";

/** 의미 단위 묶음 — 묶음 안에서는 줄바꿈하지 않는다 */
function Lines({ lines }: { lines: readonly (readonly string[])[] }) {
  return (
    <>
      {lines.map((chunks, i) => (
        <span key={i} className="block">
          {chunks.map((c, j) => (
            <span key={j}>
              {j > 0 && " "}
              <span className="inline-block">{c}</span>
            </span>
          ))}
        </span>
      ))}
    </>
  );
}

export function PriceNotice({
  accent,
  text = "#F5EFE6",
  sub = "rgba(245,239,230,0.6)",
  serif = SERIF,
  className = "",
}: PUTheme & { className?: string }) {
  const btn =
    "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[13px] font-medium tracking-wide transition-colors duration-300";
  return (
    <div className={`mx-auto w-full max-w-[640px] ${className}`} data-price-update="notice">
      <div
        className="relative px-6 py-9 text-center sm:px-12 sm:py-12"
        style={{
          border: `1px solid ${accent}40`,
          background: `linear-gradient(180deg, ${accent}12 0%, ${accent}05 100%)`,
        }}
      >
        <span
          aria-hidden
          className="absolute left-0 right-0 top-0 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
        />
        <p className="text-[11px] tracking-[0.34em]" style={{ color: accent, fontFamily: DISPLAY }}>
          {COPY.eyebrow}
        </p>
        <h3
          className="mt-4 text-[1.35rem] font-semibold leading-snug sm:text-[1.6rem]"
          style={{ color: text, fontFamily: serif }}
        >
          {COPY.title}
        </h3>
        <div aria-hidden className="mx-auto my-6 h-px w-10" style={{ background: `${accent}80` }} />
        <p className="text-[14px] leading-[1.95] sm:text-[15px]" style={{ color: sub, wordBreak: "keep-all" }}>
          <Lines lines={COPY.lead} />
        </p>
        <p
          className="mt-5 text-[14px] font-medium leading-[1.95] sm:text-[15px]"
          style={{ color: accent, wordBreak: "keep-all" }}
        >
          <Lines lines={COPY.note} />
        </p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 min-[420px]:flex-row min-[420px]:items-center">
          <a
            href={COPY.kakao}
            target="_blank"
            rel="noopener noreferrer"
            className={btn}
            style={{ background: accent, color: "#0D0E12", border: `1px solid ${accent}` }}
          >
            카카오톡으로 상담하기
          </a>
          <a
            href={`tel:${COPY.tel}`}
            className={btn}
            style={{ color: accent, border: `1px solid ${accent}66` }}
          >
            전화 {COPY.tel}
          </a>
        </div>
        <p className="mt-6 text-[11px] leading-relaxed" style={{ color: sub, opacity: 0.8, wordBreak: "keep-all" }}>
          {COPY.footnote}
        </p>
      </div>
    </div>
  );
}

/**
 * variant
 *  - "stack": 카드 안에서 가운데 정렬로 쌓는 형태 (구분선 + 예정가 + 절약 칩)
 *  - "line" : 한 줄 형태 ("2027.01 예정 230,000원 · 3만원 절약")
 *  - "right": 우측 정렬 한 줄 (가격 행 / 패키지 행)
 * unit: "won"(230,000원) | "manwon"(52만원)
 */
export function PriceDelta({
  now,
  next,
  accent,
  text = "#F5EFE6",
  sub = "rgba(245,239,230,0.55)",
  display = DISPLAY,
  variant = "stack",
  unit = "won",
  compact = false,
  className = "",
}: PUTheme & {
  now: number;
  next: number;
  variant?: "stack" | "line" | "right";
  unit?: "won" | "manwon";
  compact?: boolean;
  className?: string;
}) {
  const nextText = unit === "won" ? `${won(next)}원` : manwon(next);
  const save = savingLabel({ now, next });

  if (variant === "stack") {
    return (
      <div className="mt-auto w-full pt-4" data-price-update="delta">
      <div
        className={`pt-3 text-center ${className}`}
        style={{ borderTop: `1px solid ${accent}30` }}
      >
        <p className={`text-[10px] ${compact ? "tracking-normal" : "tracking-[0.16em]"}`} style={{ color: sub }}>
          2027.01 예정
        </p>
        <p
          className={`mt-1 font-semibold ${compact ? "text-[13px]" : "text-[15px]"}`}
          style={{ color: text, fontFamily: display }}
        >
          {nextText}
        </p>
        <span
          className="mt-2 inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-[10px] font-medium"
          style={{ color: accent, border: `1px solid ${accent}55`, background: `${accent}10` }}
        >
          {save}
        </span>
      </div>
      </div>
    );
  }

  return (
    <p
      className={`text-xs leading-relaxed ${variant === "right" ? "text-right" : ""} ${className}`}
      style={{ color: sub }}
      data-price-update="delta"
    >
      <span className="inline-block whitespace-nowrap">2027.01 예정</span>{" "}
      <span className="inline-block whitespace-nowrap font-semibold" style={{ color: text }}>
        {nextText}
      </span>{" "}
      <span className="inline-block whitespace-nowrap" style={{ color: accent }}>
        · {save}
      </span>
    </p>
  );
}
