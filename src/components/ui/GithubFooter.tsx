"use client";

const REPO = "https://github.com/jellive/jell-portfolio-3d";
const LINKEDIN = "https://www.linkedin.com/in/han-goon-yoo-429980113/";
const ARCADE = "https://arcade.jell.kr";

export function GithubFooter() {
  return (
    <div
      lang="en"
      className="pointer-events-auto absolute bottom-20 sm:bottom-3 left-1/2 -translate-x-1/2 flex w-max max-w-[calc(100vw-1.5rem)] flex-wrap justify-center gap-2"
    >
      <a
        href={REPO}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-md bg-black/60 px-3 py-1 font-mono text-xs text-white/80 backdrop-blur hover:bg-black/80 hover:text-white"
      >
        view on github
      </a>
      <a
        href={LINKEDIN}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-md bg-black/60 px-3 py-1 font-mono text-xs text-white/80 backdrop-blur hover:bg-black/80 hover:text-white"
      >
        linkedin
      </a>
      <a
        href={ARCADE}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-md bg-black/60 px-3 py-1 font-mono text-xs text-white/80 backdrop-blur hover:bg-black/80 hover:text-white"
      >
        play arcade
      </a>
    </div>
  );
}
