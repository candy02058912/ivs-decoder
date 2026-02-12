"use client"

import { Copy, Check } from "lucide-react"
import { StepBadge } from "./step-badge"
import { CharacterDisplay } from "./character-display"
import type { ParsedChar } from "@/lib/ivs-dict"

interface PreviewSectionProps {
  parsed: ParsedChar[]
  copied: boolean
  onCopy: () => void
}

export function PreviewSection({
  parsed,
  copied,
  onCopy,
}: PreviewSectionProps) {
  const hasIVS = parsed.some(p => p.vs !== '')

  return (
    <section className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <StepBadge step={2}>{"預覽與複製"}</StepBadge>
        <button
          onClick={onCopy}
          disabled={parsed.length === 0}
          className={`flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
            copied
              ? "bg-emerald-600 text-white shadow-md"
              : "bg-primary text-primary-foreground shadow-md hover:opacity-90"
          }`}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? "複製成功！" : "複製（含隱藏 IVS 編碼）"}
        </button>
      </div>

      {hasIVS && (
        <p className="mt-3 text-xs text-muted-foreground">
          {"標有"}
          <span className="mx-1 rounded border border-primary/20 bg-accent px-1 py-0.5 font-mono text-[10px] text-accent-foreground">{"U+E01Eх"}</span>
          {"的字已附帶 IVS 變體選擇器，複製後貼入注音字型文件即可顯示正確讀音。"}
        </p>
      )}

      <div className="mt-4 flex min-h-[120px] flex-wrap gap-y-10 rounded-md border border-dashed border-border bg-muted/40 p-6 pt-10">
        {parsed.length > 0 ? (
          parsed.map((p, index) => (
            <CharacterDisplay key={index} parsed={p} />
          ))
        ) : (
          <span className="text-sm text-muted-foreground">{"等待輸入文字…"}</span>
        )}
      </div>
    </section>
  )
}
