"use client";

import { useState, type ReactNode } from "react";
import { useGameStore, useUIStore } from "@/stores/gameStore";
import { setSoundEnabled } from "@/lib/audio";

export function HUD({
  isTouch = false,
  children,
}: {
  isTouch?: boolean;
  /** 왼쪽 위 묶음에서 소리 버튼 아래로 이어 쌓을 위젯들 */
  children?: ReactNode;
}) {
  const position = useGameStore((s) => s.position);
  const soundOn = useUIStore((s) => s.soundOn);
  const toggleSound = useUIStore((s) => s.toggleSound);
  const [hintCollapsed, setHintCollapsed] = useState(false);

  function onToggleSound() {
    const next = !useUIStore.getState().soundOn;
    toggleSound();
    void setSoundEnabled(next);
  }

  return (
    <div className="pointer-events-none absolute inset-0 select-none">
      {/* 왼쪽 위 위젯은 이 묶음 하나로 쌓는다. 좁은 폭에선 오른쪽 위 미니맵 묶음 몫(9rem)을 비워 둔다. */}
      <div className="absolute top-3 left-3 flex flex-col items-start gap-2 max-sm:max-w-[calc(100%-9rem)]">
        <div
          lang="en"
          className="rounded-md bg-black/60 px-3 py-2 font-mono text-xs text-white backdrop-blur"
        >
          <div className="font-bold tracking-widest">JELL WORLD</div>
          <div className="opacity-75 mt-1">
            x {position[0].toFixed(1)} · y {position[1].toFixed(1)} · z{" "}
            {position[2].toFixed(1)}
          </div>
        </div>

        <button
          type="button"
          lang="en"
          onClick={onToggleSound}
          className="pointer-events-auto rounded-md bg-black/60 px-3 py-2 font-mono text-xs text-white backdrop-blur hover:bg-black/80"
        >
          sound: {soundOn ? "ON" : "OFF"}
        </button>

        {children}
      </div>

      {!isTouch ? (
        <div className="absolute bottom-3 left-3 flex items-end gap-1">
          {!hintCollapsed ? (
            <div
              lang="en"
              className="rounded-md bg-black/60 px-3 py-2 font-mono text-xs leading-tight text-white backdrop-blur"
            >
              <div>
                <span className="text-amber-300">WASD</span> move
              </div>
              <div>
                <span className="text-amber-300">SPACE</span> jump
              </div>
              <div>
                <span className="text-amber-300">E</span> interact
              </div>
            </div>
          ) : null}
          <button
            type="button"
            onClick={() => setHintCollapsed((v) => !v)}
            aria-label="Toggle keyboard hints"
            className="pointer-events-auto rounded-md bg-black/60 px-2 py-1 font-mono text-xs text-white backdrop-blur hover:bg-black/80"
          >
            ?
          </button>
        </div>
      ) : null}
    </div>
  );
}
