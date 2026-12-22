import { useEffect, useState } from "react";

export default function CopyEmail({ email }) {
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (status === "idle") return undefined;
    const t = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(t);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  const text = { idle: "Copy email", copied: "Copied", failed: "Couldn't copy" }[status];
  return (
    <button type="button" className="copy" onClick={copy}>
      <span aria-live="polite">{text}</span>
    </button>
  );
}
