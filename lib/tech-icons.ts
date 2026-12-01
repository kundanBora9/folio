import {
  siBootstrap,
  siClaude,
  siCss,
  siHtml5,
  siJavascript,
  siMysql,
  siPhp,
  siTailwindcss,
  type SimpleIcon,
} from "simple-icons";

/**
 * Skill names from profile.skills that have a recognisable logo (simple-icons).
 * Shared by the About skills grid and the home page tech stack; others show text only.
 * Insertion order is the order the home page shows its logo tiles in.
 */
export const techIcons: Record<string, SimpleIcon> = {
  "Core PHP": siPhp,
  MySQL: siMysql,
  JavaScript: siJavascript,
  HTML5: siHtml5,
  CSS3: siCss,
  "Tailwind CSS": siTailwindcss,
  Bootstrap: siBootstrap,
  "Claude Code (AI-assisted development)": siClaude,
};
