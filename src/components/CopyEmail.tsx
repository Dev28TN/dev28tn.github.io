"use client";

import { useState } from "react";

export function CopyEmail({ email, copy, copied }: { email: string; copy: string; copied: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className="btn ghost-btn"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setOk(true);
          setTimeout(() => setOk(false), 2200);
        } catch {
          location.href = `mailto:${email}`;
        }
      }}
    >
      {ok ? copied : copy}
    </button>
  );
}
