"use client";

import { useEffect, useRef, useState } from "react";
import { useUIStore } from "@/stores/gameStore";
import { setSoundEnabled } from "@/lib/audio";
import { useHydrated } from "@/lib/useHydrated";

const STORAGE_KEY = "jell-world:sound-consent";

type Copy = {
  title: string;
  body: string;
  yes: string;
  no: string;
};

const COPY_KO: Copy = {
  title: "🎵 8-bit BGM",
  body: "이 월드는 칩튠 BGM과 효과음으로 분위기를 살립니다. 켜시겠어요? 언제든 좌상단 sound 버튼으로 토글할 수 있어요.",
  yes: "켜기",
  no: "지금은 조용히",
};

const COPY_EN: Copy = {
  title: "🎵 8-bit BGM",
  body: "This world has chiptune BGM and SFX for atmosphere. Want sound on? You can toggle it any time from the top-left sound button.",
  yes: "Turn on",
  no: "Stay silent",
};

export function SoundConsent() {
  const hydrated = useHydrated();
  const [dismissed, setDismissed] = useState(false);
  const toggleSound = useUIStore((s) => s.toggleSound);

  // 첫 렌더에서 한 번만 읽는다. hydrated 가 false 인 동안은 화면에 안 쓰이므로
  // 서버가 그린 것(아무것도 없음)과 하이드레이션 첫 렌더가 어긋나지 않는다.
  // 스토리지가 막힌 브라우저는 "이미 정했다"로 본다 — 저장을 못 하니 물어봐야 매번 다시 묻게 된다.
  const [needsConsent] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.localStorage.getItem(STORAGE_KEY) === null;
    } catch {
      return false;
    }
  });

  // 예전에는 effect 안에서 setCopy/setOpen 을 했다(react-hooks/set-state-in-effect).
  // 둘 다 순수 읽기라 렌더 단계에서 파생하면 상태가 필요 없다.
  const copy: Copy =
    hydrated && (navigator.language || "").toLowerCase().startsWith("ko")
      ? COPY_KO
      : COPY_EN;
  const open = hydrated && needsConsent && !dismissed;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const decided = useRef(false);

  // showModal 이 초점 가둠·Esc 닫기를 플랫폼에서 준다. 초점은 버튼이 아니라 창 자체(tabIndex -1)에 둔다 —
  // 버튼에 있으면 Space(점프)가 그 버튼을 눌러 동의가 저장된다. 첫 Tab 은 창 안 버튼으로 간다.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) {
      dialog.showModal();
      dialog.focus();
    }
  }, [open]);

  function decide(accept: boolean) {
    if (decided.current) return;
    decided.current = true;
    if (accept) {
      toggleSound();
      void setSoundEnabled(true);
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, accept ? "on" : "off");
    } catch {
      // 저장이 막혀도 이번 선택은 존중한다 — 모달이 남아 있는 것이 더 나쁘다.
    }
    // 지우기 전에 닫아야 플랫폼이 초점을 열기 전 자리로 돌려준다. 여기서 오는 close 이벤트는 decided 가 막는다.
    if (dialogRef.current?.open) dialogRef.current.close();
    setDismissed(true);
  }

  if (!open) return null;

  // Esc 로 닫히면 "지금은 조용히" 와 같게 처리한다. cancel 은 Esc 즉시 오지만 브라우저가 건너뛸 수 있고,
  // close 는 늘 오지만 작업 큐로 늦게 온다 — 둘 다 받고, 먼저 온 쪽만 decided 가 통과시킨다.
  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      lang={copy === COPY_EN ? "en" : "ko"}
      aria-labelledby="sound-consent-title"
      aria-describedby="sound-consent-body"
      onCancel={() => decide(false)}
      onClose={() => decide(false)}
      className="pointer-events-auto m-auto w-[min(360px,92vw)] rounded-lg border border-white/10 bg-zinc-900/95 p-6 text-white shadow-2xl outline-none backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div id="sound-consent-title" className="text-xl font-bold mb-2">
        {copy.title}
      </div>
      <div
        id="sound-consent-body"
        className="text-sm leading-relaxed text-zinc-300 mb-5"
      >
        {copy.body}
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => decide(true)}
          className="flex-1 rounded bg-amber-300 px-3 py-2 text-sm font-bold text-zinc-900 hover:bg-amber-200"
        >
          {copy.yes}
        </button>
        <button
          type="button"
          onClick={() => decide(false)}
          className="flex-1 rounded bg-white/10 px-3 py-2 text-sm font-bold hover:bg-white/20"
        >
          {copy.no}
        </button>
      </div>
    </dialog>
  );
}
