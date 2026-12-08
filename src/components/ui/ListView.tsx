"use client";

import { useEffect, useRef, useState } from "react";
import { useUIStore } from "@/stores/gameStore";
import { HOME_INTRO } from "@/data/home";
import { SKILLS } from "@/data/skills";
import { CAREER } from "@/data/career";
import { PROJECTS } from "@/data/projects";
import { CONTACTS } from "@/data/contact";
import { BLOG } from "@/data/blog";
import { playInteract } from "@/lib/audio";
import { CONTROLS_MAP } from "@/types/controls";
import { resolve, shortLabel } from "./InfoPanel";

// 목록 안에서 누른 게임 키(이동·점프·E)는 window 의 게임 리스너로 보내지 않는다.
// Enter·위아래 화살표(목록 실행·스크롤)와 Esc(패널 닫기)·Tab 은 그대로 둔다. Space 는 버튼 실행만 되고 점프는 안 된다.
const PASS_THROUGH = new Set(["Enter", "ArrowUp", "ArrowDown"]);
const GAME_KEYS = new Set(
  CONTROLS_MAP.flatMap((c) => c.keys).filter((k) => !PASS_THROUGH.has(k)),
);

// 걷지 않고도 모든 패널에 닿는 길(키보드·화면낭독기). 패널 id 는 InfoPanel resolve() 형식.
const GROUPS: { name: string; ids: string[] }[] = [
  { name: "intro", ids: [`home:${HOME_INTRO.id}`] },
  { name: "skills", ids: SKILLS.map((s) => `skill:${s.id}`) },
  { name: "career", ids: CAREER.map((c) => `career:${c.id}`) },
  { name: "projects", ids: PROJECTS.map((p) => `project:${p.id}`) },
  { name: "contact", ids: CONTACTS.map((c) => `contact:${c.id}`) },
  { name: "blog", ids: [`blog:${BLOG.id}`] },
];

export function ListView() {
  const setPanel = useUIStore((s) => s.setPanel);
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  // 펼친 목록은 HUD 묶음 어디에 있든 화면 아래 끝에서 멈추고 그 안에서 스크롤한다.
  useEffect(() => {
    if (!open) return;
    function fit() {
      const el = listRef.current;
      if (!el) return;
      const room = window.innerHeight - el.getBoundingClientRect().top - 12;
      el.style.maxHeight = `${Math.max(0, room)}px`;
    }
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [open]);

  // z-30: 펼친 목록은 뒤에 그려지는 조이스틱·footer 위에 뜨는 드롭다운이다(내용 패널 z-40 보다는 아래).
  return (
    <details
      onToggle={(e) => setOpen(e.currentTarget.open)}
      onKeyDown={(e) => {
        if (GAME_KEYS.has(e.code)) e.nativeEvent.stopPropagation();
      }}
      className="pointer-events-auto relative z-30 max-w-full"
    >
      {/* 키가 낮은 터치 화면에선 아래 조이스틱에 닿지 않게 위아래 여백을 줄인다 */}
      <summary
        lang="en"
        className="cursor-pointer rounded-md bg-black/60 px-3 py-2 hud-short:py-1 font-mono text-xs text-white backdrop-blur hover:bg-black/80"
      >
        list view
      </summary>
      <div
        ref={listRef}
        className="mt-1 w-56 max-w-full overflow-y-auto rounded-md bg-black/80 p-2 font-mono text-xs text-white backdrop-blur"
      >
        {GROUPS.map((g) => (
          <div key={g.name} className="mb-2 last:mb-0">
            <div lang="en" aria-hidden="true" className="px-1 pb-1 opacity-60">
              {g.name}
            </div>
            <ul aria-label={g.name}>
              {g.ids.map((id) => {
                const r = resolve(id);
                if (!r) return null;
                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => {
                        setPanel(id);
                        playInteract();
                      }}
                      className="w-full rounded px-1 py-1 text-left hover:bg-white/15"
                    >
                      {shortLabel(r)}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </details>
  );
}
