"use client";

import type { Weather } from "@/lib/weather";

export function WeatherCard({ data }: { data: Weather | null }) {
  if (!data) return null;
  return (
    <div
      lang="en"
      className="pointer-events-none hidden sm:block hud-short:hidden rounded-md bg-black/60 px-3 py-2 font-mono text-xs text-white backdrop-blur"
    >
      <div>
        <span className="text-amber-300">SEOUL</span>{" "}
        {Math.round(data.temperatureC)}°C {data.emoji}
      </div>
      {data.sunrise && data.sunset ? (
        <div className="opacity-75 mt-0.5 text-xs">
          🌅 {data.sunrise} · 🌇 {data.sunset}
        </div>
      ) : null}
    </div>
  );
}
