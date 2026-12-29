import {
  siAntdesign, siAxios, siClaude, siCss, siHtml5, siI18next, siJavascript, siMui, siNextdotjs, siPwa,
  siReact, siReacthookform, siReactquery, siSass, siTailwindcss, siTypescript, siZod,
} from "simple-icons";

// Rendered on the server, so only the icons in use reach the page.
const logos: Record<string, { path: string; hex: string }> = {
  "JavaScript (ES6+)": { path: siJavascript.path, hex: "B8A000" },
  TypeScript: siTypescript,
  React: { path: siReact.path, hex: "1597BD" },
  "Next.js": siNextdotjs,
  HTML5: siHtml5,
  CSS3: siCss,
  Sass: siSass,
  "Tailwind CSS": siTailwindcss,
  "Ant Design": siAntdesign,
  "Ant Design Form": siAntdesign,
  MUI: siMui,
  PWA: siPwa,
  i18next: siI18next,
  "TanStack Query": siReactquery,
  Axios: siAxios,
  "React Hook Form": siReacthookform,
  Zod: siZod,
  Claude: siClaude,
};

/** Line drawings for the skills that are ideas rather than products. */
const glyphs = {
  route: "M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM8 17h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  layout: "M4 4h16v16H4zM4 9h16M10 9v11",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4",
  image: "M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5M15 9h.01",
  split: "M12 21v-7M12 14 5 7M12 14l7-7M5 12V7h5M19 12V7h-5",
  blocks: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.5 13v7M13 16.5h7",
  screen: "M3 5h13v10H3zM7 19h6M18 10h3v10h-3z",
  check: "M4 13l5 5L20 6",
  store: "M12 4c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3ZM4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  signal: "M12 13h.01M8.5 16.5a5 5 0 0 1 0-7M15.5 9.5a5 5 0 0 1 0 7M5.5 19.5a9 9 0 0 1 0-13M18.5 6.5a9 9 0 0 1 0 13",
  link: "M8 7l-5 5 5 5M16 7l5 5-5 5M13 5l-2 14",
  table: "M4 5h16v14H4zM4 10h16M4 15h16M10 5v14",
  file: "M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6",
  upload: "M12 15V4M7 9l5-5 5 5M4 15v5h16v-5",
  qr: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 20h.01M20 14h.01",
  spark: "M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z",
  chat: "M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5",
  eye: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12ZM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  pen: "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3",
};

const ideas: Record<string, keyof typeof glyphs> = {
  "App Router": "route", "Dynamic Routing": "route", "Route Handlers": "route",
  "Server Components": "server", SSR: "server", SSG: "server", ISR: "server", Middleware: "server",
  Layouts: "layout", "Metadata & SEO": "search", "Image & Font Optimization": "image", "Code Splitting": "split",
  "Component Architecture": "blocks", "Responsive UI": "screen", "Design Consistency": "check",
  "Context API": "store", Zustand: "store", Orval: "link",
  SignalR: "signal", "REST APIs": "link", "Excel Export": "table", "PDF Generation": "file",
  "File Upload/Download": "upload", "QR Codes": "qr",
  Codex: "spark", "Prompt Engineering": "chat", "Context Engineering": "blocks", "Vibe Coding": "spark",
  "AI Code Review": "eye", "AI UI/UX Analysis": "pen",
};

export function SkillIcon({ name }: { name: string }) {
  const logo = logos[name];
  return (
    <i className="ico" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        {logo ? (
          <path d={logo.path} fill={`#${logo.hex}`} />
        ) : (
          <path d={glyphs[ideas[name] ?? "spark"]} fill="none" stroke="#1d3f8f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </svg>
    </i>
  );
}
