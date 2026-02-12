export interface ParsedChar {
  char: string       // the base visible character (e.g. "她")
  vs: string         // the actual invisible VS codepoint (empty if none)
  vsLabel: string    // human-readable label like "E01E0" for display
}

/**
 * Convert a UTF-16 surrogate pair to the actual supplementary codepoint.
 * e.g. DB40 + DDE0 -> U+E01E0
 */
function surrogatePairToCodePoint(highHex: string, lowHex: string): number | null {
  const high = parseInt(highHex, 16)
  const low = parseInt(lowHex, 16)
  if (high >= 0xD800 && high <= 0xDBFF && low >= 0xDC00 && low <= 0xDFFF) {
    return (high - 0xD800) * 0x400 + (low - 0xDC00) + 0x10000
  }
  return null
}

/**
 * Pre-process raw input text:
 * Replace literal escape sequences like \u{DB40}\u{DDE0} (surrogate pair)
 * or \u{E01E0} (direct codepoint) with the actual Unicode character.
 * This handles the format AI models output since they can't emit invisible codepoints.
 */
function decodeEscapeSequences(raw: string): string {
  // First pass: surrogate pairs \u{XXXX}\u{XXXX}
  let result = raw.replace(
    /\\u\{([0-9A-Fa-f]{4,6})\}\\u\{([0-9A-Fa-f]{4,6})\}/g,
    (match, hex1: string, hex2: string) => {
      const cp = surrogatePairToCodePoint(hex1, hex2)
      if (cp !== null) return String.fromCodePoint(cp)
      // Not a surrogate pair, try as two independent codepoints
      return String.fromCodePoint(parseInt(hex1, 16)) + String.fromCodePoint(parseInt(hex2, 16))
    }
  )
  // Second pass: single \u{XXXXX} direct codepoints
  result = result.replace(
    /\\u\{([0-9A-Fa-f]{4,6})\}/g,
    (_match, hex: string) => String.fromCodePoint(parseInt(hex, 16))
  )
  return result
}

/**
 * Check if a codepoint is in the IVS variation selector range.
 * The buttaiwan Bopomofo IVS spec uses U+E01E0+ but we accept
 * the full supplement range U+E0100-U+E01EF to be safe.
 */
function isVariationSelector(codePoint: number): boolean {
  return codePoint >= 0xE0100 && codePoint <= 0xE01EF
}

/**
 * Parse input text containing literal \u{XXXX}\u{XXXX} escape sequences.
 * Decodes them into real Unicode, then splits each base character from
 * its trailing IVS variation selector.
 */
export function parseIVSText(input: string): ParsedChar[] {
  const decoded = decodeEscapeSequences(input)
  const result: ParsedChar[] = []
  const codePoints = [...decoded]

  let i = 0
  while (i < codePoints.length) {
    const char = codePoints[i]
    let vs = ''
    let vsLabel = ''

    if (i + 1 < codePoints.length) {
      const nextCP = codePoints[i + 1].codePointAt(0)
      if (nextCP !== undefined && isVariationSelector(nextCP)) {
        vs = codePoints[i + 1]
        vsLabel = `U+${nextCP.toString(16).toUpperCase()}`
        i++
      }
    }

    result.push({ char, vs, vsLabel })
    i++
  }

  return result
}

/**
 * Build the output string from parsed characters.
 * Each base character is followed by its VS (if present).
 * This is what gets written to the clipboard.
 */
export function buildOutputText(parsed: ParsedChar[]): string {
  return parsed.map(p => p.char + p.vs).join('')
}
