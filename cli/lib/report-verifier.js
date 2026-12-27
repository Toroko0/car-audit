"use strict";

const fs = require("fs");
const path = require("path");

const VALID_CONFIDENCE = new Set(["OBSERVED", "INFERRED", "HYPOTHESIS"]);

function normalizeCategory(raw) {
  const norm = String(raw || "").trim().toUpperCase();
  if (norm === "C" || norm === "CRITICAL" || norm === "ERROR" || norm === "BLOCKER") {
    return "C";
  }
  if (norm === "A" || norm === "ASSUMPTION" || norm === "WARNING" || norm === "WARN" || norm === "HIGH" || norm === "MEDIUM") {
    return "A";
  }
  if (norm === "R" || norm === "REFINEMENT" || norm === "NOTE" || norm === "LOW" || norm === "INFO") {
    return "R";
  }
  return null;
}

function normalizeWhitespace(str) {
  return String(str || "").replace(/\r\n/g, "\n").replace(/\s+/g, " ").trim();
}

function toPosixRel(raw) {
  return String(raw || "").replace(/\\/g, "/").replace(/^\.\//, "").trim();
}

function isSafeRelativePath(relPath) {
  if (!relPath || relPath.includes("\0")) return false;
  if (path.isAbsolute(relPath) || /^[A-Za-z]:/.test(relPath)) return false;
  const parts = relPath.split("/");
  return !parts.some((p) => p === "..");
}

function buildTargetMap(targetFiles) {
  const map = new Map();
  if (!targetFiles) return map;
  if (targetFiles instanceof Map) {
    for (const [k, v] of targetFiles.entries()) {
      map.set(toPosixRel(k), String(v || "").replace(/\r\n/g, "\n"));
    }
    return map;
  }
  if (Array.isArray(targetFiles)) {
    for (const entry of targetFiles) {
      if (entry && typeof entry === "object" && entry.path) {
        map.set(toPosixRel(entry.path), String(entry.content || "").replace(/\r\n/g, "\n"));
      }
    }
    return map;
  }
  if (typeof targetFiles === "object") {
    for (const [k, v] of Object.entries(targetFiles)) {
      map.set(toPosixRel(k), String(v || "").replace(/\r\n/g, "\n"));
    }
  }
  return map;
}

function loadTargetContent(fileRel, targetMap, baseDir) {
  if (targetMap.has(fileRel)) return targetMap.get(fileRel);
  if (!baseDir || !isSafeRelativePath(fileRel)) return null;
  const resolvedBase = path.resolve(baseDir);
  const abs = path.resolve(resolvedBase, fileRel);
  if (!abs.startsWith(resolvedBase + path.sep) || !fs.existsSync(abs)) return null;
  try {
    const realBase = fs.realpathSync(resolvedBase);
    const realTarget = fs.realpathSync(abs);
    if (!realTarget.startsWith(realBase + path.sep)) return null;
    if (!fs.statSync(realTarget).isFile()) return null;
    return fs.readFileSync(realTarget, "utf8").replace(/\r\n/g, "\n");
  } catch (_) {
    return null;
  }
}

function quoteExistsInText(quote, text) {
  const q = String(quote || "").replace(/\r\n/g, "\n").trim();
  if (!q || !text) return false;
  if (text.includes(q)) return true;
  const normQ = normalizeWhitespace(q);
  const normT = normalizeWhitespace(text);
  return normQ.length > 0 && normT.includes(normQ);
}

function computeVerdict(verifiedFindings) {
  let hasC = false;
  let hasA = false;
  for (const f of verifiedFindings) {
    if (f.category === "C") hasC = true;
    else if (f.category === "A") hasA = true;
  }
  if (hasC) return "BLOCK";
  if (hasA) return "REVISE";
  return "PASS";
}

function verifyReport(report, opts = {}) {
  const errors = [];
  const warnings = [];
  const verifiedFindings = [];
  const rejectedFindings = [];

  if (!report || typeof report !== "object" || Array.isArray(report)) {
    return {
      valid: false,
      verdict: "PASS",
      errors: ["Report must be a JSON object with a 'findings' array."],
      warnings,
      verifiedFindings,
      rejectedFindings,
      summary: { total: 0, verified: 0, rejected: 0, critical: 0, assumption: 0, refinement: 0 }
    };
  }

  if (!Array.isArray(report.findings)) {
    return {
      valid: false,
      verdict: "PASS",
      errors: ["Report is missing a required 'findings' array."],
      warnings,
      verifiedFindings,
      rejectedFindings,
      summary: { total: 0, verified: 0, rejected: 0, critical: 0, assumption: 0, refinement: 0 }
    };
  }

  const targetMap = buildTargetMap(opts.targetFiles);
  const diffText = typeof opts.diffText === "string" ? opts.diffText.replace(/\r\n/g, "\n") : "";
  const baseDir = opts.baseDir ? path.resolve(opts.baseDir) : null;
  const requireEvidence = opts.requireEvidence !== false;
  const requireGuardProof = opts.requireGuardProof !== false;
  const hasAnyTargetText = targetMap.size > 0 || diffText.length > 0 || Boolean(baseDir);

  report.findings.forEach((raw, idx) => {
    const label = raw && typeof raw === "object" && raw.id ? String(raw.id) : `findings[${idx}]`;
    const reasons = [];

    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      rejectedFindings.push({ index: idx, id: label, reasons: ["Finding entry must be an object."], finding: raw });
      errors.push(`${label}: finding entry must be an object`);
      return;
    }

    const rawCat = raw.category ?? raw.severity ?? (typeof raw.id === "string" ? raw.id.charAt(0) : "");
    const category = normalizeCategory(rawCat);
    if (!category) {
      reasons.push(`Invalid category/severity: ${JSON.stringify(rawCat)}`);
    }

    const confidenceRaw = String(raw.confidence || "INFERRED").trim().toUpperCase();
    const confidence = VALID_CONFIDENCE.has(confidenceRaw) ? confidenceRaw : null;
    if (!confidence) {
      reasons.push(`Invalid confidence '${raw.confidence}' (expected OBSERVED, INFERRED, or HYPOTHESIS)`);
    }

    const needsStrict = category === "C" || category === "A";

    // guard_search_proof check for C/A
    const guardProof = typeof raw.guard_search_proof === "string" ? raw.guard_search_proof.trim() : "";
    if (needsStrict && requireGuardProof && !guardProof) {
      reasons.push("Missing required 'guard_search_proof' for C/A finding");
    }

    // evidence_quote check
    const evidenceQuote = typeof raw.evidence_quote === "string" ? raw.evidence_quote.trim() : "";
    if (needsStrict && requireEvidence && !evidenceQuote) {
      reasons.push("Missing required 'evidence_quote' for C/A finding");
    }

    // file & line bounds validation
    let fileRel = null;
    let fileContent = null;
    if (raw.file !== undefined && raw.file !== null && String(raw.file).trim() !== "") {
      fileRel = toPosixRel(raw.file);
      if (!isSafeRelativePath(fileRel)) {
        reasons.push(`Unsafe or non-relative file path '${raw.file}'`);
      } else {
        fileContent = loadTargetContent(fileRel, targetMap, baseDir);
      }

      if (raw.line !== undefined && raw.line !== null) {
        const lineNum = Number(raw.line);
        if (!Number.isInteger(lineNum) || lineNum < 1) {
          reasons.push(`Invalid line number ${JSON.stringify(raw.line)} (must be integer >= 1)`);
        } else if (fileContent !== null) {
          const totalLines = fileContent === "" ? 1 : fileContent.split("\n").length;
          if (lineNum > totalLines) {
            reasons.push(`Line ${lineNum} out of bounds for '${fileRel}' (total lines: ${totalLines})`);
          }
        }
      }
    } else if (raw.line !== undefined && raw.line !== null) {
      const lineNum = Number(raw.line);
      if (!Number.isInteger(lineNum) || lineNum < 1) {
        reasons.push(`Invalid line number ${JSON.stringify(raw.line)} (must be integer >= 1)`);
      }
    }

    // Verify evidence_quote actually exists in target content or diff
    if (evidenceQuote && hasAnyTargetText) {
      let found = false;
      if (fileContent !== null) {
        found = quoteExistsInText(evidenceQuote, fileContent);
      } else if (diffText) {
        found = quoteExistsInText(evidenceQuote, diffText);
      } else if (targetMap.size > 0 && !fileRel) {
        for (const content of targetMap.values()) {
          if (quoteExistsInText(evidenceQuote, content)) {
            found = true;
            break;
          }
        }
      }
      if (!found && (fileContent !== null || (diffText && !fileRel))) {
        reasons.push(`evidence_quote not found in target${fileRel ? ` '${fileRel}'` : " diff"}`);
      } else if (!found && diffText && fileRel && !quoteExistsInText(evidenceQuote, diffText)) {
        reasons.push(`evidence_quote not found in target '${fileRel}' or diff`);
      } else if (!found && fileRel && fileContent === null && !diffText && baseDir) {
        warnings.push(`${label}: target file '${fileRel}' not found on disk; quote existence unchecked`);
      }
    }

    const normalized = {
      ...raw,
      id: raw.id || `CAR-${category || "U"}-${idx + 1}`,
      category: category || "A",
      confidence: confidence || "INFERRED",
      ...(fileRel ? { file: fileRel } : {}),
      ...(evidenceQuote ? { evidence_quote: evidenceQuote } : {}),
      ...(guardProof ? { guard_search_proof: guardProof } : {})
    };

    if (reasons.length > 0) {
      rejectedFindings.push({ index: idx, id: normalized.id, reasons, finding: normalized });
      for (const r of reasons) errors.push(`${normalized.id}: ${r}`);
    } else {
      verifiedFindings.push(normalized);
    }
  });

  const verdict = computeVerdict(verifiedFindings);
  const declaredVerdict = typeof report.verdict === "string" ? report.verdict.trim().toUpperCase() : null;
  if (declaredVerdict) {
    if (!["BLOCK", "REVISE", "PASS"].includes(declaredVerdict)) {
      errors.push(`Invalid declared verdict '${report.verdict}' (expected BLOCK, REVISE, or PASS)`);
    } else if (declaredVerdict !== verdict) {
      warnings.push(
        `Declared verdict '${declaredVerdict}' disagrees with verified verdict '${verdict}' (BLOCK iff >=1 verified C, REVISE iff >=1 verified A and 0 C, PASS otherwise)`
      );
    }
  }

  const critical = verifiedFindings.filter((f) => f.category === "C").length;
  const assumption = verifiedFindings.filter((f) => f.category === "A").length;
  const refinement = verifiedFindings.filter((f) => f.category === "R").length;

  return {
    valid: errors.length === 0,
    verdict,
    errors,
    warnings,
    verifiedFindings,
    rejectedFindings,
    summary: {
      total: report.findings.length,
      verified: verifiedFindings.length,
      rejected: rejectedFindings.length,
      critical,
      assumption,
      refinement
    }
  };
}

module.exports = {
  VALID_CONFIDENCE,
  normalizeCategory,
  computeVerdict,
  verifyReport
};
