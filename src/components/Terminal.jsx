import { useEffect, useRef, useState } from "react";
import { useAuth } from "../auth.jsx";
import styles from "../styles/Terminal.module.css";

const COMMANDS = {
  help: () => ["Dostępne polecenia: help, whoami, date, echo <tekst>, clear"],
  whoami: (_args, user) => [user],
  date: () => [new Date().toLocaleString("pl-PL")],
  echo: (args) => [args.join(" ")],
};

export default function Terminal() {
  const { user } = useAuth();
  const [lines, setLines] = useState([
    { kind: "out", text: `Witaj ${user}` },
    { kind: "out", text: "Wpisz help, aby zobaczyć dostępne polecenia." },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [cursor, setCursor] = useState(null); // position while browsing history
  const inputRef = useRef(null);
  const outputRef = useRef(null);

  // Keep the newest line in view
  useEffect(() => {
    const el = outputRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  function run(raw) {
    const text = raw.trim();
    setLines((l) => [...l, { kind: "in", text: raw }]);
    if (!text) return;

    setHistory((h) => [...h, text]);
    const [name, ...args] = text.split(/\s+/);

    if (name === "clear") {
      setLines([]);
      return;
    }

    if (Object.hasOwn(COMMANDS, name)) {
      const out = COMMANDS[name](args, user).map((t) => ({ kind: "out", text: t }));
      setLines((l) => [...l, ...out]);
    } else {
      setLines((l) => [
        ...l,
        { kind: "out", text: `Nieznane polecenie: ${name}. Wpisz help.` },
      ]);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    run(input);
    setInput("");
    setCursor(null);
  }

  function handleKeyDown(e) {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (cursor === null) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setInput("");
      } else {
        setCursor(next);
        setInput(history[next]);
      }
    }
  }

  const prompt = `${user}@hosting:~$`;

  return (
    <div className={styles.wrapper} onClick={() => inputRef.current?.focus()}>
      <div className={styles.output} ref={outputRef} role="log" aria-live="polite">
        {lines.map((line, i) => (
          <div key={i} className={styles.line}>
            {line.kind === "in" && <span className={styles.prompt}>{prompt} </span>}
            {line.text}
          </div>
        ))}
        <form className={styles.inputRow} onSubmit={handleSubmit}>
          <span className={styles.prompt}>{prompt}</span>
          <input
            ref={inputRef}
            className={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Polecenie"
            autoFocus
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
          />
        </form>
      </div>
    </div>
  );
}