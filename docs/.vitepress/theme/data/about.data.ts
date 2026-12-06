import { createContentLoader } from "vitepress";

export interface InlineToken {
  type: "text" | "link" | "strong" | "code";
  text: string;
  href?: string;
}

export interface AboutSection {
  heading: string;
  paragraphs: InlineToken[][];
  items: InlineToken[][];
}

export interface AboutData {
  title: string;
  intro: InlineToken[][];
  sections: AboutSection[];
}

declare const data: AboutData;
export { data };

const SAFE_URL_RE = /^(https?:\/\/|mailto:|\/)/i;

function parseInline(raw: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;
  let lastIndex = 0;

  for (const match of raw.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      tokens.push({ type: "text", text: raw.slice(lastIndex, index) });
    }

    if (match[1] !== undefined && match[2] !== undefined) {
      const href = match[2].trim();
      if (SAFE_URL_RE.test(href)) {
        tokens.push({ type: "link", text: match[1], href });
      } else {
        tokens.push({ type: "text", text: match[1] });
      }
    } else if (match[3] !== undefined) {
      tokens.push({ type: "strong", text: match[3] });
    } else if (match[4] !== undefined) {
      tokens.push({ type: "code", text: match[4] });
    }

    lastIndex = index + match[0].length;
  }

  if (lastIndex < raw.length) {
    tokens.push({ type: "text", text: raw.slice(lastIndex) });
  }

  return tokens.length ? tokens : [{ type: "text", text: raw }];
}

function stripFrontmatter(src: string): string {
  return src.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");
}

function parseAboutMarkdown(src: string, fallbackTitle: string): AboutData {
  const cleaned = stripFrontmatter(src)
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\r\n/g, "\n");

  const intro: InlineToken[][] = [];
  const sections: AboutSection[] = [];
  let current: AboutSection | null = null;
  let paragraphLines: string[] = [];

  const flushParagraph = () => {
    if (!paragraphLines.length) return;
    const text = paragraphLines.join(" ").trim();
    paragraphLines = [];
    if (!text) return;
    const tokens = parseInline(text);
    if (current) {
      current.paragraphs.push(tokens);
    } else {
      intro.push(tokens);
    }
  };

  for (const rawLine of cleaned.split("\n")) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      continue;
    }

    if (/^##\s+/.test(line)) {
      flushParagraph();
      current = {
        heading: line.replace(/^##\s+/, "").trim(),
        paragraphs: [],
        items: [],
      };
      sections.push(current);
      continue;
    }

    if (/^#\s+/.test(line)) {
      flushParagraph();
      continue;
    }

    const listMatch = line.match(/^(?:[-*+]|\d+\.)\s+(.+)$/);
    if (listMatch) {
      flushParagraph();
      const tokens = parseInline(listMatch[1].trim());
      if (current) {
        current.items.push(tokens);
      } else {
        current = { heading: "", paragraphs: [], items: [tokens] };
        sections.push(current);
      }
      continue;
    }

    paragraphLines.push(line);
  }

  flushParagraph();

  return {
    title: fallbackTitle,
    intro,
    sections: sections.filter(
      (s) => s.heading || s.paragraphs.length || s.items.length,
    ),
  };
}

export default createContentLoader("about.md", {
  includeSrc: true,
  transform(raw): AboutData {
    const page = raw[0];
    if (!page) {
      return { title: "关于我", intro: [], sections: [] };
    }
    const title = String(page.frontmatter.title ?? "关于我").trim() || "关于我";
    return parseAboutMarkdown(page.src ?? "", title);
  },
});
