/**
 * 2027년 1월 가격 조정 사전 안내 — 단일 데이터 소스
 * 기준: 2027_가격인상안_v2.xlsx · "최종 가격표" 시트
 *
 * - 인상되는 상품만 담습니다. 동결 상품(클래식·재즈 옵션, 사회, 축가, 축가+사회 패키지)은 포함하지 않습니다.
 * - now  = 현재 예약가(기존 표기 그대로 유지)
 * - next = 2027년 1월 적용 예정가
 * - 허브(inusmusic-main)와 개별 사이트(inusclassic / inusrealjazz / inusmw)에 같은 파일을 둡니다.
 */

export const PRICE_UPDATE_COPY = {
  eyebrow: "2027 PRICE UPDATE",
  title: "2027년 가격 조정 사전 안내",
  /** 각 줄은 의미 단위(띄어쓰기 없이 줄바꿈되지 않는 묶음)로 나눈다 */
  lead: [
    ["변함없는 품격과", "높은 완성도를 위해"],
    ["2027년 1월부터", "일부 서비스의", "가격이 조정됩니다."],
  ],
  note: [
    ["가격 조정 전", "예약하시면"],
    ["현재 가격으로", "진행하실 수 있습니다."],
  ],
  footnote: "※ 예약 확정 기준 등 세부 조건은 상담 시 안내해 드립니다.",
  kakao: "https://pf.kakao.com/_wxovaM/chat",
  tel: "02-423-2772",
} as const;

export type PriceRow = { key: string; label: string; sub?: string; now: number; next: number };

/** 원 단위 */
export const CLASSIC_UPDATE: PriceRow[] = [
  { key: "solo", label: "Piano Solo", sub: "피아노 독주", now: 100000, next: 120000 },
  { key: "duo", label: "Duo", sub: "2중주", now: 180000, next: 210000 },
  { key: "trio", label: "Trio", sub: "3중주", now: 230000, next: 270000 },
  { key: "quartet", label: "Quartet", sub: "4중주", now: 300000, next: 350000 },
  { key: "quintet", label: "Quintet", sub: "5중주", now: 370000, next: 420000 },
  { key: "sextet", label: "Sextet", sub: "6중주", now: 450000, next: 500000 },
  { key: "septet", label: "Septet", sub: "7중주", now: 520000, next: 600000 },
];

export const JAZZ_UPDATE: PriceRow[] = [
  { key: "solo", label: "Piano Solo", sub: "피아노 독주", now: 100000, next: 120000 },
  { key: "duo", label: "Duo", sub: "2중주", now: 180000, next: 210000 },
  { key: "trio", label: "Trio", sub: "3중주", now: 260000, next: 300000 },
  { key: "quartet", label: "Quartet", sub: "4중주", now: 340000, next: 400000 },
  { key: "quintet", label: "Quintet", sub: "5중주", now: 420000, next: 480000 },
  { key: "vocal", label: "Jazz Vocal", sub: "재즈 싱어 · 본식 5곡", now: 200000, next: 230000 },
  { key: "reception", label: "Reception Live", sub: "피로연 재즈 보컬", now: 100000, next: 120000 },
];

/** 키: `${인원}-${곡수}` */
export const MUSICAL_UPDATE: PriceRow[] = [
  { key: "2-3", label: "2인 3곡", sub: "실속", now: 320000, next: 350000 },
  { key: "2-4", label: "2인 4곡", sub: "일반", now: 360000, next: 400000 },
  { key: "3-3", label: "3인 3곡", sub: "실속", now: 450000, next: 500000 },
  { key: "3-4", label: "3인 4곡", sub: "일반", now: 500000, next: 550000 },
  { key: "4-3", label: "4인 3곡", sub: "실속", now: 550000, next: 600000 },
  { key: "4-4", label: "4인 4곡", sub: "일반", now: 650000, next: 720000 },
  { key: "4-5", label: "4인 5곡", sub: "고급", now: 750000, next: 830000 },
];

/** 완성형 패키지 — 할인가 기준, 원 단위(만원 × 10,000) */
export const PACKAGE_UPDATE: Record<string, PriceRow> = {
  "classic-with": { key: "classic-with", label: "클래식 3중주 + 축가 + 주례 있는 사회", now: 460000, next: 500000 },
  "classic-without": { key: "classic-without", label: "클래식 3중주 + 축가 + 주례 없는 사회", now: 480000, next: 520000 },
  "jazz-with": { key: "jazz-with", label: "재즈 3중주 + 축가 + 주례 있는 사회", now: 500000, next: 540000 },
  "jazz-without": { key: "jazz-without", label: "재즈 3중주 + 축가 + 주례 없는 사회", now: 520000, next: 560000 },
  "musical-2-basic": { key: "musical-2-basic", label: "실속형 뮤지컬 2인 + 사회", now: 450000, next: 480000 },
  "musical-2-normal": { key: "musical-2-normal", label: "일반형 뮤지컬 2인 + 사회", now: 500000, next: 540000 },
  "musical-4-basic": { key: "musical-4-basic", label: "실속형 뮤지컬 4인 + 사회", now: 680000, next: 730000 },
  "musical-4-normal": { key: "musical-4-normal", label: "일반형 뮤지컬 4인 + 사회", now: 780000, next: 850000 },
  "musical-4-premium": { key: "musical-4-premium", label: "고급형 뮤지컬 4인 + 사회", now: 880000, next: 960000 },
  "musical-full": { key: "musical-full", label: "프리미엄 풀캐스트", now: 950000, next: 1050000 },
};

/* ───────── 포맷 헬퍼 ───────── */

export const won = (n: number) => n.toLocaleString("ko-KR");

/** 만원 단위 표기 (정수만 사용: 48만원) */
export const manwon = (n: number) => `${n / 10000}만원`;

export const saving = (r: { now: number; next: number }) => r.next - r.now;

/** "4만원 절약" */
export const savingLabel = (r: { now: number; next: number }) => `${saving(r) / 10000}만원 절약`;

export const byKey = (rows: PriceRow[], key: string) => rows.find((r) => r.key === key);
