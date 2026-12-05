'use client';

/** Exact-string count-up. SSR and progress=1 render `value` unchanged. */

interface Parsed {
  prefix: string;
  target: number;
  suffix: string;
  decimals: number;
  holdSuffixUntilEnd: boolean;
}

function parseExact(raw: string): Parsed | null {
  const match = raw.match(/^([^0-9]*?)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numPart, suffix] = match;
  const decimalIdx = numPart.indexOf('.');
  const decimals = decimalIdx >= 0 ? numPart.length - decimalIdx - 1 : 0;
  const target = Number(numPart.replace(/,/g, ''));
  if (!Number.isFinite(target)) return null;
  return {
    prefix,
    target,
    suffix,
    decimals,
    holdSuffixUntilEnd: suffix === '+++',
  };
}

function formatAt(parsed: Parsed, current: number, done: boolean): string {
  const clamped = Math.max(0, Math.min(parsed.target, current));
  const rounded =
    parsed.decimals > 0 ? clamped.toFixed(parsed.decimals) : String(Math.round(clamped));
  const suffix = parsed.holdSuffixUntilEnd && !done ? '' : parsed.suffix;
  return `${parsed.prefix}${rounded}${suffix}`;
}

export default function KcseCountUp({
  value,
  progress,
  className,
}: {
  value: string;
  /** 0–1 eased progress; 1 (or static) shows the exact final string. */
  progress: number;
  className?: string;
}) {
  const parsed = parseExact(value);
  const done = progress >= 1 || !parsed;
  const shown = done ? value : formatAt(parsed, parsed.target * progress, false);

  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-grid tabular-nums">
        <span className="col-start-1 row-start-1 invisible select-none">{value}</span>
        <span className="col-start-1 row-start-1">{shown}</span>
      </span>
    </span>
  );
}
