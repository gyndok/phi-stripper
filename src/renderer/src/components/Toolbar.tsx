import { Category } from "../../../scrubber/types";

interface Props {
  stats: Record<Category, number>;
  onScrub: () => void;
  onClear: () => void;
}

const DISPLAY_LABELS: Partial<Record<Category, string>> = {
  NAME: "names",
  DATE: "dates",
  MRN: "MRNs",
  SSN: "SSNs",
  PHONE: "phones",
  FAX: "faxes",
  EMAIL: "emails",
  ADDRESS: "addresses",
  ZIP: "ZIPs",
  URL: "URLs",
  IP: "IPs",
  ACCOUNT: "accounts",
  ORG: "orgs",
  PLACE: "places",
};

function formatStats(stats: Record<Category, number>): string {
  const parts: string[] = [];
  for (const [cat, label] of Object.entries(DISPLAY_LABELS) as Array<
    [Category, string]
  >) {
    const n = stats[cat] ?? 0;
    if (n > 0) parts.push(`${n} ${label}`);
  }
  return parts.length ? `Redacted: ${parts.join(", ")}` : "Redacted: none";
}

export function Toolbar({ stats, onScrub, onClear }: Props) {
  return (
    <div className="toolbar">
      <button type="button" onClick={onScrub} className="btn">
        Scrub
      </button>
      <button type="button" onClick={onClear} className="btn">
        Clear
      </button>
      <span className="stats">{formatStats(stats)}</span>
    </div>
  );
}
