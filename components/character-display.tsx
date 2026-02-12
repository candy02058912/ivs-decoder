import type { ParsedChar } from "@/lib/ivs-dict"

interface CharacterDisplayProps {
  parsed: ParsedChar
}

export function CharacterDisplay({ parsed }: CharacterDisplayProps) {
  const { char, vsLabel } = parsed
  const isPunctuation = /[\u3000-\u303F\uFF00-\uFFEF\u2000-\u206F.,;:!?\u3002\uFF0C\uFF01\uFF1F\uFF1B\uFF1A\u300C\u300D\u300E\u300F\u3010\u3011\u2026]/.test(char)

  if (isPunctuation) {
    return (
      <span className="flex flex-col items-center mx-0.5">
        <span className="text-2xl leading-normal text-card-foreground">{char}</span>
      </span>
    )
  }

  return (
    <span className="relative flex flex-col items-center mx-0.5">
      {vsLabel ? (
        <span className="absolute -top-6 whitespace-nowrap rounded border border-primary/20 bg-accent px-1.5 py-0.5 font-mono text-[10px] leading-none text-accent-foreground">
          {vsLabel}
        </span>
      ) : null}
      <span
        className={`text-2xl leading-normal ${
          vsLabel
            ? "font-bold text-primary border-b-2 border-primary/30"
            : "text-card-foreground"
        }`}
      >
        {char}
      </span>
    </span>
  )
}
