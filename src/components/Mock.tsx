import type { CSSProperties } from "react";
import type { Dict } from "@/i18n/dictionaries";

export const mockKinds = ["builder", "ledger", "mail", "hotel", "energy", "legal"] as const;

/** A block that snaps into place; `i` sets its turn in the assembly. */
const at = (i: number) => ({ "--i": i }) as CSSProperties;

export function Mock({ index, t }: { index: number; t: Dict["mock"] }) {
  const kind = mockKinds[index];
  return (
    <div className={`mock mock-${kind}`} aria-hidden="true">
      <div className="mock-bar pc" style={at(0)}>
        <b>{t[kind].title}</b>
        <i className="dot" />
        <i className="dot" />
      </div>
      {kind === "builder" && (
        <div className="m-builder">
          <div className="pc side" style={at(1)}><i /><i /><i /><i /></div>
          <div className="pc head" style={at(2)}>{t.builder.a}</div>
          <div className="pc hero-b" style={at(3)}><i /><i /><span>{t.builder.c}</span></div>
          <div className="pc tile" style={at(4)}>{t.builder.b}</div>
          <div className="pc tile alt" style={at(5)} />
          <div className="pc tile warm" style={at(6)} />
        </div>
      )}
      {kind === "ledger" && (
        <div className="m-ledger">
          <div className="pc row th" style={at(1)}><span>{t.ledger.a}</span><span>{t.ledger.b}</span><span>{t.ledger.c}</span></div>
          {[[70, 62, 0], [52, 0, 40], [80, 55, 0], [44, 0, 77]].map(([a, b, c], i) => (
            <div className="pc row" style={at(i + 2)} key={i}>
              <i style={{ inlineSize: `${a}%` }} />
              <i className="num" style={{ inlineSize: `${b}%` }} />
              <i className="num alt" style={{ inlineSize: `${c}%` }} />
            </div>
          ))}
          <div className="pc total" style={at(6)}><span className="badge">{t.ledger.d}</span></div>
        </div>
      )}
      {kind === "mail" && (
        <div className="m-mail">
          <div className="folders">
            {[t.mail.a, t.mail.b, t.mail.c].map((f, i) => (
              <span className="pc" style={at(i + 1)} key={f}>{f}</span>
            ))}
          </div>
          <div className="list">
            {[0, 1, 2].map((i) => (
              <div className="pc letter" style={at(i + 3)} key={i}><em /><div><i /><i /></div></div>
            ))}
            <div className="pc sign" style={at(6)}>
              <svg viewBox="0 0 120 36"><path d="M4 26c12-22 20-22 18-6s10 8 18-6 8 22 22 8 12-8 18-2 18 2 36-12" /></svg>
              <span className="badge">{t.mail.d}</span>
            </div>
          </div>
        </div>
      )}
      {kind === "hotel" && (
        <div className="m-hotel">
          {[1, 2].map((n) => (
            <div className="pc room" style={at(n)} key={n}><em /><b>{t.hotel.a}</b><i /></div>
          ))}
          <div className="pc cart" style={at(3)}>
            <b>{t.hotel.b}</b>
            <div className="qr">
              {Array.from({ length: 49 }, (_, i) => <i key={i} className={(i * 7 + (i % 5)) % 3 ? "on" : ""} />)}
            </div>
            <span className="badge">{t.hotel.c}</span>
          </div>
          <div className="pc days" style={at(4)}>
            {Array.from({ length: 14 }, (_, i) => <i key={i} className={i > 3 && i < 8 ? "on" : ""} />)}
          </div>
        </div>
      )}
      {kind === "energy" && (
        <div className="m-energy">
          <div className="pc chart" style={at(1)}>
            {[42, 66, 51, 80, 62, 94, 74, 58].map((h, i) => (
              <i key={i} style={{ "--h": `${h}%`, "--i": i + 2 } as CSSProperties} />
            ))}
          </div>
          <div className="pc ring" style={at(3)}><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" /><circle cx="18" cy="18" r="15" className="val" /></svg></div>
          <div className="pc queue" style={at(5)}><b>{t.energy.a}</b><span className="badge warm">{t.energy.c}</span><span className="btn-s">{t.energy.b}</span></div>
        </div>
      )}
      {kind === "legal" && (
        <div className="m-legal">
          <div className="pc avatar" style={at(1)}><em /><span className="badge">{t.legal.c}</span></div>
          {[t.legal.a, t.legal.b].map((label, i) => (
            <div className="pc field" style={at(i + 2)} key={label}><small>{label}</small><div><i /><b>✓</b></div></div>
          ))}
          <div className="pc steps" style={at(4)}><i className="on" /><i className="on" /><i className="on" /><i /></div>
        </div>
      )}
    </div>
  );
}
