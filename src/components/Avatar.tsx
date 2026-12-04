// Illustrated avatar (person in scrubs), drawn as SVG.

export type AvatarLook = {
  bg: string; // background
  sc: string; // scrubs colour
  sk: string; // skin
  hair: "short" | "long" | "curly" | "bun";
  hc: string; // hair colour
  steth?: boolean;
};

function Hair({ hair, hc }: { hair: AvatarLook["hair"]; hc: string }) {
  switch (hair) {
    case "short":
      return <path d="M29 42 C27 24 38 18 49 18 C61 18 69 25 67 41 C64 33 58 29 50 30 C42 31 34 34 29 42 Z" fill={hc} />;
    case "long":
      return <path d="M28 46 C24 22 38 16 48 16 C60 16 72 22 68 46 C66 34 58 28 48 28 C38 28 31 34 28 46 Z M28 44 C26 62 30 70 34 72 L35 44 Z M68 44 C70 62 66 70 62 72 L61 44 Z" fill={hc} />;
    case "curly":
      return (
        <g fill={hc}>
          <circle cx="34" cy="30" r="9" /><circle cx="44" cy="23" r="10" /><circle cx="56" cy="23" r="10" />
          <circle cx="64" cy="31" r="9" /><circle cx="30" cy="40" r="6" /><circle cx="66" cy="40" r="6" />
        </g>
      );
    case "bun":
      return (
        <>
          <circle cx="48" cy="16" r="8" fill={hc} />
          <path d="M29 42 C27 24 38 20 48 20 C60 20 70 26 67 42 C62 32 56 30 48 30 C40 30 33 33 29 42 Z" fill={hc} />
        </>
      );
  }
}

export function Avatar({ look, size = 112 }: { look: AvatarLook; size?: number }) {
  return (
    <svg viewBox="0 0 96 96" width={size} height={size} aria-hidden="true">
      <rect width="96" height="96" fill={look.bg} />
      <path d="M14 100 C14 74 28 66 48 66 C68 66 82 74 82 100 Z" fill={look.sc} />
      <path d="M38 67 L48 80 L58 67 Z" fill="rgba(0,0,0,.18)" />
      {look.steth && (
        <>
          <path d="M36 70 C30 84 34 92 44 93 C52 94 57 88 56 82" fill="none" stroke="#dbe7ff" strokeWidth="3" strokeLinecap="round" />
          <circle cx="56" cy="80" r="4" fill="#ffc93c" stroke="#dbe7ff" strokeWidth="2" />
        </>
      )}
      <rect x="42" y="56" width="12" height="12" rx="4" fill={look.sk} style={{ filter: "brightness(.95)" }} />
      <circle cx="29" cy="45" r="3.5" fill={look.sk} />
      <circle cx="67" cy="45" r="3.5" fill={look.sk} />
      <circle cx="48" cy="42" r="19" fill={look.sk} />
      <Hair hair={look.hair} hc={look.hc} />
      <circle cx="41" cy="44" r="2.3" fill="#14213d" />
      <circle cx="55" cy="44" r="2.3" fill="#14213d" />
      <path d="M42 51 Q48 56 54 51" fill="none" stroke="#14213d" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
