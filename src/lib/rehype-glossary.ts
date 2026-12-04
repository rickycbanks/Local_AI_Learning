import { glossaryTerms } from "@/lib/glossary";

interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

const SKIP_TAGS = new Set([
  "a",
  "button",
  "code",
  "dfn",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "kbd",
  "pre",
  "script",
  "style",
  "svg",
]);

const SKIP_NODE_TYPES = new Set([
  "mdxJsxFlowElement",
  "mdxJsxTextElement",
  "mdxFlowExpression",
  "mdxTextExpression",
  "mdxjsEsm",
]);

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

interface MatcherIndex {
  regex: RegExp | null;
  exactCaseMap: Map<string, string>;
  lowerCaseMap: Map<string, string>;
}

function buildMatcherIndex(): MatcherIndex {
  const exactCaseMap = new Map<string, string>();
  const lowerCaseMap = new Map<string, string>();
  const allPhrases: string[] = [];

  for (const entry of glossaryTerms) {
    const aliases = entry.aliases ?? [];
    const exactAliases = entry.exactCaseAliases ?? [];
    const fallbackAliases =
      aliases.length === 0 && exactAliases.length === 0 ? [entry.term] : [];

    for (const phrase of [...aliases, ...fallbackAliases]) {
      const key = phrase.toLowerCase();
      if (!lowerCaseMap.has(key)) {
        lowerCaseMap.set(key, entry.slug);
        allPhrases.push(phrase);
      }
    }

    for (const phrase of exactAliases) {
      if (!exactCaseMap.has(phrase)) {
        exactCaseMap.set(phrase, entry.slug);
        allPhrases.push(phrase);
      }
    }
  }

  if (allPhrases.length === 0) {
    return { regex: null, exactCaseMap, lowerCaseMap };
  }

  const uniqueLongestFirst = Array.from(new Set(allPhrases)).sort(
    (left, right) => right.length - left.length,
  );

  const pattern = uniqueLongestFirst.map(escapeRegExp).join("|");
  const regex = new RegExp(`(?<![A-Za-z0-9_-])(${pattern})(?![A-Za-z0-9_-])`, "gi");

  return { regex, exactCaseMap, lowerCaseMap };
}

const matcherIndex = buildMatcherIndex();

function resolveGlossarySlug(matchedText: string): string | undefined {
  return (
    matcherIndex.exactCaseMap.get(matchedText) ??
    matcherIndex.lowerCaseMap.get(matchedText.toLowerCase())
  );
}

function splitTextWithGlossaryTerms(text: string): HastNode[] | null {
  const { regex } = matcherIndex;
  if (!regex || text.trim().length === 0) {
    return null;
  }

  regex.lastIndex = 0;
  const nodes: HastNode[] = [];
  let lastIndex = 0;
  let foundAny = false;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    const matchedText = match[0];
    const slug = resolveGlossarySlug(matchedText);
    if (!slug) {
      continue;
    }

    foundAny = true;
    const startIndex = match.index;
    if (startIndex > lastIndex) {
      nodes.push({
        type: "text",
        value: text.slice(lastIndex, startIndex),
      });
    }

    nodes.push({
      type: "element",
      tagName: "dfn",
      properties: {
        dataGlossarySlug: slug,
      },
      children: [
        {
          type: "text",
          value: matchedText,
        },
      ],
    });

    lastIndex = startIndex + matchedText.length;
  }

  if (!foundAny) {
    return null;
  }

  if (lastIndex < text.length) {
    nodes.push({
      type: "text",
      value: text.slice(lastIndex),
    });
  }

  return nodes;
}

function transformNode(node: HastNode): void {
  if (SKIP_NODE_TYPES.has(node.type)) {
    return;
  }

  if (node.type === "element" && node.tagName && SKIP_TAGS.has(node.tagName.toLowerCase())) {
    return;
  }

  if (!Array.isArray(node.children) || node.children.length === 0) {
    return;
  }

  const nextChildren: HastNode[] = [];

  for (const child of node.children) {
    if (child.type === "text" && typeof child.value === "string") {
      const replaced = splitTextWithGlossaryTerms(child.value);
      if (replaced) {
        nextChildren.push(...replaced);
      } else {
        nextChildren.push(child);
      }
    } else {
      transformNode(child);
      nextChildren.push(child);
    }
  }

  node.children = nextChildren;
}

export default function rehypeGlossary() {
  return (tree: HastNode) => {
    transformNode(tree);
  };
}
