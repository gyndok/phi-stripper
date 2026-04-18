import { useState } from "react";

interface Props {
  value: string;
}

export function OutputPane({ value }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // Clipboard unavailable; nothing to do in a local tool.
    }
  }

  return (
    <div className="pane pane-output">
      <div className="pane-header">
        STRIPPED OUTPUT
        <button
          type="button"
          className="copy-btn"
          onClick={handleCopy}
          disabled={!value}
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </div>
      <textarea
        className="pane-textarea"
        value={value}
        readOnly
        spellCheck={false}
      />
    </div>
  );
}
