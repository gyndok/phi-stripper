import { useEffect, useMemo, useRef, useState } from "react";
import { scrub, emptyStats } from "../../scrubber";
import { InputPane } from "./components/InputPane";
import { OutputPane } from "./components/OutputPane";
import { Toolbar } from "./components/Toolbar";
import "./App.css";

export default function App(): React.JSX.Element {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [stats, setStats] = useState(() => emptyStats());
  const timer = useRef<number | null>(null);

  function runScrub(text: string) {
    const r = scrub(text);
    setOutput(r.cleanText);
    setStats(r.stats);
  }

  useEffect(() => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => runScrub(input), 300);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [input]);

  function handleClear() {
    setInput("");
    setOutput("");
    setStats(emptyStats());
  }

  function handleScrubNow() {
    runScrub(input);
  }

  // ⌘K / Ctrl-K to clear
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        handleClear();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const footer = useMemo(
    () => "Automated scrubbing. Review output before sharing.",
    [],
  );

  return (
    <div className="app">
      <Toolbar stats={stats} onScrub={handleScrubNow} onClear={handleClear} />
      <div className="panes">
        <InputPane value={input} onChange={setInput} />
        <OutputPane value={output} />
      </div>
      <div className="footer">{footer}</div>
    </div>
  );
}
