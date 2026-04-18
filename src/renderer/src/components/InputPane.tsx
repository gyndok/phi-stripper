import { ChangeEvent } from "react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function InputPane({ value, onChange }: Props) {
  return (
    <div className="pane pane-input">
      <div className="pane-header">INPUT</div>
      <textarea
        className="pane-textarea"
        value={value}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => onChange(e.target.value)}
        placeholder="Paste clinical text here…"
        spellCheck={false}
      />
    </div>
  );
}
