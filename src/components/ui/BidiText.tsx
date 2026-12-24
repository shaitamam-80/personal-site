import { Fragment, type ReactNode } from "react";

const HEBREW = /[\u0590-\u05FF]/;

// A Latin run: words that start with a Latin letter, joined by spaces or
// commas, optionally preceded by a one- or two-letter Hebrew prefix and a
// hyphen ("ה-", "ב-"). Parentheses and sentence punctuation stay outside the
// run unless the whole parenthetical is English (see below).
const WORD = String.raw`[A-Za-z0-9](?:[A-Za-z0-9&+'’/_-]|\.(?=[A-Za-z0-9]))*`;
const RUN = new RegExp(
  String.raw`(?<=^|[\s(])([\u0590-\u05FF]{1,2}-)?([A-Za-z]` +
    String.raw`(?:[A-Za-z0-9&+'’/_-]|\.(?=[A-Za-z0-9]))*` +
    String.raw`(?:[ ,]+${WORD})*)`,
  "g",
);
const PREFIXED_NUMBER = /(?<=^|[\s(])([\u0590-\u05FF]{1,2}-\d+)/g;
// A whole parenthetical in English, "(PubMed, Embase, Cochrane Library)":
// isolate it with its parentheses, so when it wraps each line reads as
// English, "(PubMed, Embase," then "Cochrane Library)".
const ENGLISH_PARENTHETICAL = /\(([A-Za-z][^()\u0590-\u05FF]*)\)/g;

/**
 * Hebrew text with English in it: isolates each English run (<bdi>) so
 * lists, parentheses and commas keep their order, and keeps a Hebrew prefix
 * glued to its word ("ה-HealthTech", "מ-10"). Strings with no Hebrew are
 * returned unchanged, so the English page renders as before.
 */
export default function BidiText({ text }: { text: string }): ReactNode {
  if (!HEBREW.test(text)) return text;

  const parts: ReactNode[] = [];
  let last = 0;
  const matches = [
    ...[...text.matchAll(ENGLISH_PARENTHETICAL)].map((m) => ({
      index: m.index ?? 0,
      length: m[0].length,
      prefix: "",
      body: m[0],
      latin: true,
    })),
    ...[...text.matchAll(RUN)].map((m) => ({
      index: m.index ?? 0,
      length: m[0].length,
      prefix: m[1] ?? "",
      body: m[2],
      latin: true,
    })),
    ...[...text.matchAll(PREFIXED_NUMBER)].map((m) => ({
      index: m.index ?? 0,
      length: m[0].length,
      prefix: "",
      body: m[1],
      latin: false,
    })),
  ].sort((a, b) => a.index - b.index || b.length - a.length);

  matches.forEach((m, i) => {
    if (m.index < last) return;
    if (m.index > last) parts.push(text.slice(last, m.index));
    const run = m.latin ? <bdi>{m.body}</bdi> : m.body;
    parts.push(
      m.prefix || !m.latin ? (
        <span key={i} className="whitespace-nowrap">
          {m.prefix}
          {run}
        </span>
      ) : (
        <Fragment key={i}>{run}</Fragment>
      ),
    );
    last = m.index + m.length;
  });
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}
