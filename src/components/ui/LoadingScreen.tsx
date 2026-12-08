"use client";

const TOTAL_CELLS = 16;
const STEP_MS = 90;

export function LoadingScreen() {
  // 실제 로딩 진행률을 알 수 없으므로 숫자 없이 "불러오는 중" 상태만 보인다(진행률 없는 progressbar).
  return (
    <div
      className="w-full h-full grid place-items-center text-white"
      style={{ background: "#ffc8a0" }}
    >
      <div className="flex flex-col items-center gap-4 text-zinc-900">
        <div lang="en" className="text-2xl font-mono font-bold tracking-widest">
          JELL WORLD
        </div>
        <div
          className="flex gap-0.5 border-2 border-zinc-900 bg-zinc-900/10 p-1"
          style={{ width: TOTAL_CELLS * 14 + 8 }}
          role="progressbar"
          aria-labelledby="loading-status"
        >
          {Array.from({ length: TOTAL_CELLS }).map((_, i) => (
            <div
              key={i}
              className="motion-safe:animate-pulse"
              style={{
                width: 12,
                height: 16,
                background: "#1a1a1a",
                animationDelay: `${i * STEP_MS}ms`,
              }}
            />
          ))}
        </div>
        <div id="loading-status" className="text-xs font-mono opacity-70">
          월드 불러오는 중
        </div>
      </div>
    </div>
  );
}
