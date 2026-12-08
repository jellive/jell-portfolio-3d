"use client";

import { useState } from "react";

/**
 * Small share button: copies the current page URL to clipboard and shows
 * a "URL copied" toast for 1.5s. Shows a failure toast when the clipboard
 * API is blocked or unavailable (insecure context).
 */
export function CopyUrlButton() {
  const [toast, setToast] = useState<string | null>(null);

  async function copy() {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setToast("URL copied");
    } catch {
      setToast("복사 못 했어요 — 주소창에서 복사해 주세요");
    }
    setTimeout(() => setToast(null), 1500);
  }

  function shareX() {
    if (typeof window === "undefined") return;
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(
      "Check out Jell World — a 3D voxel portfolio",
    );
    window.open(
      `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <div className="pointer-events-auto flex flex-col items-start gap-1">
      <div lang="en" className="flex gap-1 whitespace-nowrap">
        <button
          type="button"
          onClick={copy}
          className="rounded-md bg-black/60 px-3 py-2 font-mono text-xs text-white backdrop-blur hover:bg-black/80"
        >
          copy URL
        </button>
        <button
          type="button"
          onClick={shareX}
          className="rounded-md bg-black/60 px-3 py-2 font-mono text-xs text-white backdrop-blur hover:bg-black/80"
        >
          share to X
        </button>
      </div>
      {/* status 영역은 늘 붙어 있고 토스트만 안에서 나타난다 */}
      <div role="status">
        {toast && (
          <div className="rounded-md bg-amber-300/95 px-2 py-1 font-mono text-xs text-zinc-900">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
