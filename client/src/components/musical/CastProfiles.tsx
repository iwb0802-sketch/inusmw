import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

/**
 * 뮤지컬웨딩 배우 프로필 (허브 /musical · 개별 inusmw.kr 동일 파일)
 * - 이력 데이터는 ACTOR_HIGHLIGHTS 한 곳에서만 관리합니다. 첫 항목은 항상 "뮤지컬웨딩 공연 경력 8년 이상" 입니다.
 * - 생년월일·신장·체중·연락처 등 개인정보는 싣지 않습니다.
 */
const MINT = "#5BBCB4";
const DARK_CARD = "#14100b";

export const ACTOR_HIGHLIGHTS: Record<string, { en: string; items: string[] }> = {
  "정유근": {
    en: "Musical Actor",
    items: [
      "뮤지컬웨딩 공연 경력 8년 이상",
      "동국대학교 연극학부 뮤지컬 전공",
      "뮤지컬 ‘올슉업’ 채드 역",
      "뮤지컬 ‘렌트’ 로저 역",
      "창작 뮤지컬 ‘나는 나비’ 동훈 역",
      "동국대학교 정기 공연 주연 경력",
      "서울랜드 쇼뮤지컬 ‘애니멀 킹’ 넘버 및 더빙 녹음 참여",
    ],
  },
  "정예지": {
    en: "Musical Actress",
    items: [
      "뮤지컬웨딩 공연 경력 8년 이상",
      "뮤지컬 ‘삼총사’ 샤를린느 역",
      "뮤지컬 ‘서른 즈음에’ 혜원 역",
      "뮤지컬 ‘러브레터’ 학생 역",
      "영화 ‘1980’ 사회자 역",
      "영화 ‘귀공자’ 의료진 역",
      "tvN ‘내 남편과 결혼해줘’ 출연",
      "SBS ‘치얼업’ 출연",
      "KBS ‘크레이지 러브’ 출연",
      "tvN ‘명불허전’ 등 다수 드라마 및 영화 출연",
    ],
  },
  "박예인": {
    en: "Musical Actress",
    items: [
      "뮤지컬웨딩 공연 경력 8년 이상",
      "안양예술고등학교 연극영화과 졸업",
      "호서대학교 연극과 졸업",
      "서울교육대학교 대학원 교육연극과 입학",
      "뮤지컬 ‘레미제라블’ 코제트 역",
      "뮤지컬 ‘스프링 어웨이크닝’ 벤들라 역",
      "뮤지컬 ‘킬러파티’ 주인경 역",
      "연극 ‘세 자매’ 마샤 역",
      "다수 교육기관 연극·뮤지컬 강사 활동",
    ],
  },
  "이진수": {
    en: "Musical Actor",
    items: [
      "뮤지컬웨딩 공연 경력 8년 이상",
      "국제예술대학교 음악과 뮤지컬 전공 졸업",
      "뮤지컬 ‘신비아파트: 붉은 눈의 저주’ 구인남·미라 역",
      "뮤지컬 ‘쉘터’ 앤드·워드 역",
      "오산르네상스 포럼 재즈 페스티벌 보컬 공연",
    ],
  },
  "주승진": {
    en: "Musical Actor",
    items: [
      "뮤지컬웨딩 공연 경력 8년 이상",
      "바리톤 보컬 및 연기",
      "연극 ‘머피연대기’ 출연",
      "연극 ‘개명’ 하정환 역",
      "행사 및 연극 무대 활동",
    ],
  },
  "나서영": {
    en: "Musical Actress",
    items: [
      "뮤지컬웨딩 공연 경력 8년 이상",
      "국립극장 달오름극장 뮤지컬 ‘우리 벗아’ 어린 방제 역",
      "평창 동계올림픽 문화행사 뮤지컬 갈라쇼 공연",
      "뮤지컬 ‘인생이 노답이라’ 하루 역",
      "서울연극제 프린지 및 서울창작공간 연극축제 공연",
      "뮤지컬 웹드라마 ‘레미제라블’ 서영 역",
      "웹드라마 ‘뮤지컬 배우들에게 축가를 부탁했을 때’ 출연",
      "라뜰리에 영상대전 수상작 ‘L’ateland’ 주연",
      "평택 영필름 페스티벌 ‘이 별의 일상’ 주연",
      "서울시 시민청 예술가 및 거리예술 공연 활동",
    ],
  },
};

/**
 * 의미 단위 줄바꿈: 짧은 작품명(‘…’), 괄호 묶음, 가운뎃점으로 이어진 이름은 한 덩어리로 묶고
 * 나머지는 어절(공백) 단위로만 줄을 바꾼다. (Safari 는 "(" 바로 뒤에서 줄을 끊는 문제가 있어 괄호는 항상 묶음)
 */
const CHUNK = /((?:‘[^’]*’[^\s‘(]*)+|\([^)]*\)[^\s(]*|[^\s·]+(?:·[^\s·]+)+)/;
function renderItem(text: string): ReactNode {
  return text.split(CHUNK).map((s, i) => {
    if (i % 2 === 0) return s;
    const keep = s.startsWith("(") || s.length <= 16;
    return keep ? (
      <span key={i} className="whitespace-nowrap">
        {s}
      </span>
    ) : (
      s
    );
  });
}

function Nb({ children }: { children: ReactNode }) {
  return <span className="inline-block whitespace-nowrap">{children}</span>;
}

/** 배우 라인업 소개 문구 (재즈·축가 페이지의 연주자·싱어 소개 톤과 동일한 구성) */
export function CastIntro() {
  return (
    <div className="mx-auto mt-10 max-w-2xl text-center break-keep md:mt-12" data-cast-intro>
      <h3 className="t3 text-[#F0EFE9]">
        <Nb>무대에서 쌓아 온 실력,</Nb> <Nb>예식에서 완성되는 감동.</Nb>
      </h3>
      <p className="t7 mt-5 text-[rgba(240,239,233,0.80)]">
        <Nb>뮤지컬을 비롯해 국립극장 공연,</Nb> <Nb>뮤지컬 갈라쇼,</Nb> <Nb>영화·드라마 등</Nb>{" "}
        <Nb>다양한 무대와 작품에서 활동해 온</Nb> <Nb>전문 배우들이 함께합니다.</Nb>
      </p>
      <p className="t7 mt-4 text-[rgba(240,239,233,0.80)]">
        <Nb>대표 배우 모두 8년 이상의</Nb> <Nb>뮤지컬웨딩 공연 경력을 바탕으로</Nb>{" "}
        <Nb>섬세한 감정 표현과</Nb> <Nb>풍성한 하모니를 선사하며,</Nb> <Nb>예식의 흐름에 어울리는</Nb>{" "}
        <Nb>완성도 높은 공연을 만들어 갑니다.</Nb>
      </p>
    </div>
  );
}

type Actor = { name: string; role: string; image: string };

/** 배우 프로필 모달: 이름·영문 직업명·사진 → 주요 이력 */
export function ActorProfileModal({ actor, onClose }: { actor: Actor | null; onClose: () => void }) {
  useEffect(() => {
    if (!actor) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [actor, onClose]);

  const info = actor ? ACTOR_HIGHLIGHTS[actor.name] : undefined;
  return (
    <AnimatePresence>
      {actor && info && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${actor.name} 프로필`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="relative w-full overflow-hidden rounded-2xl max-h-[90vh] supports-[height:100dvh]:max-h-[calc(100dvh-2rem)]"
            style={{ backgroundColor: DARK_CARD, overflowY: "auto", overscrollBehavior: "contain", WebkitOverflowScrolling: "touch", maxWidth: "480px", border: "1px solid rgba(240,239,233,0.10)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full"
              style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255, 0.8)" }}
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex flex-col" data-actor-modal={actor.name}>
              {/* 1. 사진 · 이름 · 영문 직업명 */}
              <div className="flex items-center gap-4 px-5 pb-5 pt-5 pr-14">
                <div className="w-24 flex-shrink-0 overflow-hidden rounded-xl border border-[rgba(240,239,233,0.10)] bg-[#050705] sm:w-28" style={{ aspectRatio: "4 / 5" }}>
                  <img src={actor.image} alt={`${actor.name} ${info.en} 프로필 사진`} className="h-full w-full object-cover object-center" />
                </div>
                <div className="min-w-0">
                  <p className="lbl lbl-mb mb-1 uppercase" style={{ color: MINT }}>Actor Profile</p>
                  <h3 className="t3 en text-[#F0EFE9]">{actor.name}</h3>
                  <p className="t7 mt-1" style={{ color: MINT }}>{info.en}</p>
                </div>
              </div>
              {/* 2. 주요 이력 */}
              <div className="border-t border-[rgba(240,239,233,0.10)] px-5 pb-6 pt-5">
                <p className="t8 mb-3 text-[rgba(240,239,233,0.80)]">주요 이력</p>
                <ul className="flex flex-col gap-2" data-actor-highlights>
                  {info.items.map((it, i) => (
                    <li key={i} className="t7 flex items-start gap-2.5 text-[rgba(240,239,233,0.85)]" style={i === 0 ? { color: "#F0EFE9", fontWeight: 600 } : undefined}>
                      <span aria-hidden className="w-1 flex-shrink-0 rounded-full" style={{ height: 4, marginTop: "calc(0.8em - 2px)", backgroundColor: "rgba(91,188,180,0.7)" }} />
                      <span className="min-w-0">{renderItem(it)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
