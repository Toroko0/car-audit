import fs from "node:fs";
import path from "node:path";

export const FALLBACK_LEAF = "playbooks/_first-principles-fallback.md";

export function stripInlineComment(raw) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === "\\" && inDouble) {
      i++;
      continue;
    }
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
    } else if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
    } else if (ch === "#" && !inSingle && !inDouble) {
      if (i === 0 || /\s/.test(raw[i - 1])) {
        return raw.slice(0, i).trim();
      }
    }
  }
  return raw.trim();
}

export function parseScalar(raw) {
  const val = stripInlineComment(raw);
  if (val === "true") return true;
  if (val === "false") return false;
  if (
    (val.startsWith('"') && val.endsWith('"')) ||
    (val.startsWith("'") && val.endsWith("'"))
  ) {
    return val.slice(1, -1);
  }
  return val;
}

export function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { error: "Missing leading YAML frontmatter delimiter (`---`)" };
  }
  const closeMatch = normalized.slice(4).match(/\n---(?:\n|$)/);
  if (!closeMatch) {
    return { error: "Missing closing YAML frontmatter delimiter (`---`)" };
  }

  const endIdx = 4 + closeMatch.index;
  const rawYaml = normalized.slice(4, endIdx);
  const body = normalized.slice(endIdx + closeMatch[0].length);
  const data = {};
  const lines = rawYaml.split("\n");

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) {
      return { error: `Malformed YAML frontmatter line: ${line}` };
    }
    const key = line.slice(0, colonIdx).trim();
    const rest = stripInlineComment(line.slice(colonIdx + 1));

    if (rest.startsWith("[") && rest.endsWith("]")) {
      const inner = rest.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(",").map((s) => String(parseScalar(s)).trim()).filter(Boolean)
        : [];
    } else if (rest === "") {
      const arr = [];
      while (i + 1 < lines.length && /^\s*-\s+/.test(lines[i + 1])) {
        i++;
        arr.push(String(parseScalar(lines[i].replace(/^\s*-\s+/, ""))).trim());
      }
      data[key] = arr;
    } else {
      data[key] = parseScalar(rest);
    }
  }

  return { data, body };
}

export function globToRegExp(pattern) {
  let regex = "";
  let i = 0;
  while (i < pattern.length) {
    const ch = pattern[i];
    if (ch === "*") {
      if (pattern[i + 1] === "*") {
        if (pattern[i + 2] === "/") {
          regex += "(?:.*/)?";
          i += 3;
          continue;
        }
        regex += ".*";
        i += 2;
        continue;
      }
      regex += pattern.includes("/") ? "[^/]*" : ".*";
      i++;
    } else if (ch === "?") {
      regex += "[^/]";
      i++;
    } else if ("\\^$.|+()[]{}".includes(ch)) {
      regex += "\\" + ch;
      i++;
    } else {
      regex += ch;
      i++;
    }
  }
  return new RegExp(`^${regex}$`, "i");
}

export function matchesFileType(filePath, pattern) {
  const normFile = String(filePath || "").trim().replace(/\\/g, "/").replace(/^\.\//, "");
  const normPat = String(pattern || "").trim().replace(/\\/g, "/").replace(/^\.\//, "");
  if (!normFile || !normPat) return false;
  const target = normPat.includes("/") ? normFile : path.posix.basename(normFile);
  return globToRegExp(normPat).test(target);
}

export function normalizeLeafKey(leafSpec) {
  const raw = String(leafSpec || "").trim().replace(/^\/+/, "");
  if (raw === FALLBACK_LEAF || `playbooks/${raw}` === FALLBACK_LEAF) {
    return FALLBACK_LEAF;
  }
  return raw.startsWith("playbooks/") ? raw : `playbooks/${raw}`;
}

export function resolveLeaf(tree, expectedLeaf) {
  if (typeof expectedLeaf !== "string" || !expectedLeaf.trim()) return null;
  const raw = expectedLeaf.trim().replace(/^\/+/, "");
  const withPlaybooks = raw.startsWith("playbooks/") ? raw : `playbooks/${raw}`;
  if (raw === FALLBACK_LEAF || withPlaybooks === FALLBACK_LEAF) {
    return {
      id: "_first-principles-fallback",
      path: FALLBACK_LEAF,
      pillar: null,
      file_types: [],
      isFallback: true,
    };
  }
  const asId = raw.replace(/^playbooks\//, "").replace(/\.md$/, "");

  return (
    tree.leaves.find(
      (leaf) =>
        leaf.path === raw ||
        leaf.path === withPlaybooks ||
        leaf.id === asId
    ) || null
  );
}

export function extractMarkdownTitle(body) {
  const match = String(body || "").match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : "";
}

export function walkFiles(dirPath, filterFn = () => true) {
  if (!fs.existsSync(dirPath)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, filterFn));
    } else if (filterFn(full, entry.name)) {
      results.push(full);
    }
  }
  return results.sort();
}

export function computeBinaryF1(tp, fp, fn) {
  const precision = tp + fp === 0 ? 1 : tp / (tp + fp);
  const recall = tp + fn === 0 ? 1 : tp / (tp + fn);
  const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);
  return {
    tp,
    fp,
    fn,
    precision: Number(precision.toFixed(4)),
    recall: Number(recall.toFixed(4)),
    f1: Number(f1.toFixed(4)),
  };
}

export function approxTokens(textOrBytes) {
  const bytes =
    typeof textOrBytes === "number"
      ? textOrBytes
      : Buffer.byteLength(String(textOrBytes || ""), "utf8");
  return Math.ceil(bytes / 4);
}
