/**
 * VenueVideoGallery
 * 예식 장소(베뉴) 중심의 영상 포트폴리오 카드.
 * - 세로(숏폼)·가로(롱폼) 영상을 같은 크기의 카드/스테이지에 담고, 원본 비율(9:16 / 16:9)을 그대로 유지합니다.
 * - 스테이지 여백은 영상 자체 색감으로 미리 만든 앰비언트 배경(작은 이미지)으로 채워 검은 띠를 없앱니다.
 * - 썸네일은 실제 영상 프레임이며, 재생 전에는 iframe 을 불러오지 않습니다.
 */
import { useState } from "react";

export type VenueVideo = {
  id: string; // YouTube video id
  orientation: "portrait" | "landscape";
  venue: string; // 예식 장소
  scene: string; // 예식 장면
  ensemble: string; // 편성
  song: string; // 곡명
};

export type VenueVideoTheme = {
  accent: string;
  text: string;
  muted: string;
  cardBg: string;
  border: string;
  borderHover: string;
  serif: string;
  radius: string;
  tint: string; // 앰비언트 위에 얹는 사이트 톤 (rgba)
};

type Props = {
  videos: VenueVideo[];
  theme: VenueVideoTheme;
  gridClassName?: string;
  cardClassName?: string;
  staggerMs?: number;
  imageBase?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function VenueVideoGallery({
  videos,
  theme,
  gridClassName = "",
  cardClassName = "",
  staggerMs = 0,
  imageBase = "/images/videos",
}: Props) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7 max-w-5xl mx-auto ${gridClassName}`}>
      {videos.map((v, i) => {
        const isActive = active === v.id;
        const portrait = v.orientation === "portrait";
        const label = `${v.venue} · ${v.scene}`;

        return (
          <article
            key={v.id}
            className={`group relative overflow-hidden border transition-colors duration-500 ${cardClassName}`}
            style={{
              background: theme.cardBg,
              borderColor: theme.border,
              borderRadius: theme.radius,
              transitionDelay: staggerMs ? `${i * staggerMs}ms` : undefined,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = theme.borderHover)}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = theme.border)}
          >
            {/* Stage — 모든 카드 동일 크기, 영상은 원본 비율로 중앙 배치 */}
            <div className="relative overflow-hidden aspect-[4/5] md:aspect-square bg-black">
              <img
                src={`${imageBase}/${v.id}-bg.webp`}
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover scale-110"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse at 50% 45%, transparent 0%, ${theme.tint} 100%)`,
                }}
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className={`relative overflow-hidden bg-black ${
                    portrait
                      ? "h-[calc(100%-28px)] md:h-[calc(100%-44px)] aspect-[9/16]"
                      : "w-[calc(100%-28px)] md:w-[calc(100%-56px)] aspect-video"
                  }`}
                  style={{
                    boxShadow: `0 0 0 1px ${theme.accent}55, 0 22px 50px -12px rgba(0,0,0,0.7)`,
                    borderRadius: "2px",
                  }}
                >
                  {isActive ? (
                    <>
                      <iframe
                        src={`https://www.youtube.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                        title={label}
                        className="absolute inset-0 h-full w-full"
                        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                        allowFullScreen
                        style={{ border: 0 }}
                      />
                      <button
                        type="button"
                        onClick={() => setActive(null)}
                        aria-label="영상 닫기"
                        className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center bg-black/65 text-white transition-colors hover:bg-black/85"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                          <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActive(v.id)}
                      aria-label={`${label} 영상 재생`}
                      className="absolute inset-0 block h-full w-full cursor-pointer border-0 bg-transparent p-0"
                    >
                      <img
                        src={`${imageBase}/${v.id}.webp`}
                        alt={`${v.venue} ${v.scene} — ${v.ensemble} 연주 영상`}
                        loading="lazy"
                        decoding="async"
                        width={portrait ? 720 : 1280}
                        height={portrait ? 1280 : 720}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <span className="absolute inset-0 bg-black/25 transition-colors duration-500 group-hover:bg-black/10" />
                      <span
                        className="absolute inset-x-0 bottom-0 h-1/3"
                        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.55), transparent)" }}
                      />
                      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                        <span
                          className="flex h-14 w-14 items-center justify-center rounded-full backdrop-blur-sm transition-all duration-300 group-hover:scale-110 md:h-16 md:w-16"
                          style={{ border: `1.5px solid ${theme.accent}`, background: "rgba(0,0,0,0.38)" }}
                        >
                          <svg
                            className="ml-0.5 h-5 w-5 md:h-6 md:w-6"
                            viewBox="0 0 24 24"
                            fill={theme.accent}
                            aria-hidden="true"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </span>
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Caption — 베뉴명 중심 */}
            <div className="px-5 pb-6 pt-5 md:px-7 md:pb-7 md:pt-6">
              <div className="flex items-center gap-3">
                <span
                  className="text-[11px] tracking-[0.28em]"
                  style={{ color: theme.accent, fontFamily: "'Playfair Display', 'Cormorant Garamond', serif" }}
                >
                  {pad(i + 1)}
                </span>
                <span className="h-px flex-1" style={{ background: `${theme.accent}40` }} />
                <span className="text-[11px] tracking-[0.12em]" style={{ color: theme.accent }}>
                  {v.ensemble}
                </span>
              </div>
              <h3
                className="mt-3.5 text-[1.3rem] leading-snug md:text-[1.5rem]"
                style={{
                  color: theme.text,
                  fontFamily: theme.serif,
                  fontWeight: 600,
                  wordBreak: "keep-all",
                  textWrap: "balance",
                }}
              >
                {v.venue}
              </h3>
              <p
                className="mt-1.5 text-[13px] leading-relaxed md:text-sm"
                style={{ color: theme.muted, wordBreak: "keep-all", textWrap: "pretty" }}
              >
                {v.scene}
                {v.song ? (
                  <>
                    <span className="mx-2 opacity-50" aria-hidden="true">
                      ·
                    </span>
                    <span style={{ color: theme.text, opacity: 0.85 }}>
                      {(() => {
                        const m = v.song.match(/^(.*?)\s*(\([^)]*\))$/);
                        return m ? (
                          <>
                            {m[1]} <span className="whitespace-nowrap opacity-80">{m[2]}</span>
                          </>
                        ) : (
                          v.song
                        );
                      })()}
                    </span>
                  </>
                ) : null}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
