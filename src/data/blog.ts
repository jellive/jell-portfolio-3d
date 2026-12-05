export interface BlogPost {
  id: string;
  title: string;
  blurb: string;
  date: string;
  tags: string[];
  url: string;
}

export interface BlogLibrary {
  id: string;
  name: string;
  url: string;
  posts: BlogPost[];
  position: [number, number];
}

export const BLOG: BlogLibrary = {
  id: "library",
  name: "Jell's Blog",
  url: "https://blog.jell.kr",
  position: [6, -15],
  posts: [
    {
      id: "rules-did-nothing-a-hook-did",
      title:
        '코딩 에이전트에게 "초록불을 믿지 마라" 는 규칙을 줬더니 아무것도 바뀌지 않았습니다. 막았더니 고쳤습니다',
      blurb:
        "스크립트가 없는 워크스페이스를 건너뛴 exit 0 을 통과로 믿은 사건과, 규칙 대신 훅으로 막은 기록.",
      date: "2026.09",
      tags: ["코딩 에이전트", "Claude Code", "측정"],
      url: "https://blog.jell.kr/posts/dev/2026/09/21/rules-did-nothing-a-hook-did/",
    },
    {
      id: "dependency-sweep-and-the-ci-that-ran-nothing",
      title:
        "의존성 취약점 228건을 정리하다가, 3주째 한 번도 안 돌던 테스트를 찾았습니다",
      blurb:
        "열 개 레포의 취약점 알림을 닫다가 발견한, 초록인데 아무것도 돌리지 않던 CI.",
      date: "2026.09",
      tags: ["의존성", "보안", "CI"],
      url: "https://blog.jell.kr/posts/dev/2026/09/15/dependency-sweep-and-the-ci-that-ran-nothing/",
    },
    {
      id: "flutter-clean-architecture-webview-bridge",
      title:
        "Flutter Clean Architecture + WebView 브릿지 패턴 — 네이티브와 웹의 경계를 넘다",
      blurb:
        "쿡팅 앱에서 어디까지 네이티브로 만들고 어디서부터 웹을 가져올지 정한 방법.",
      date: "2026.03",
      tags: ["Flutter", "Clean Architecture", "WebView"],
      url: "https://blog.jell.kr/posts/dev/architecture/2026/03/16/flutter-clean-architecture-webview-bridge/",
    },
    {
      id: "nestjs-bullmq-ai-microservice-architecture",
      title: "NestJS + BullMQ로 AI 레시피 생성 마이크로서비스 구축하기",
      blurb:
        "15~30초 걸리는 AI 응답을 서버리스 타임아웃 밖으로 — 별도 서비스와 큐로 분리한 구조.",
      date: "2026.03",
      tags: ["NestJS", "BullMQ", "AI"],
      url: "https://blog.jell.kr/posts/dev/architecture/2026/03/16/nestjs-bullmq-ai-microservice-architecture/",
    },
    {
      id: "couple-planner-realtime-sync-conflict-resolution",
      title:
        "Next.js + Supabase로 커플 앱 실시간 동기화 구현하기 — 충돌 해결까지",
      blurb:
        "두 사람이 같은 데이터를 동시에 고칠 때 생기는 문제와 충돌 해결.",
      date: "2026.03",
      tags: ["Next.js", "Supabase", "Realtime"],
      url: "https://blog.jell.kr/posts/dev/architecture/2026/03/16/couple-planner-realtime-sync-conflict-resolution/",
    },
  ],
};
