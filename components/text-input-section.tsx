"use client"

import { StepBadge } from "./step-badge"

interface TextInputSectionProps {
  text: string
  onTextChange: (text: string) => void
}

export function TextInputSection({ text, onTextChange }: TextInputSectionProps) {
  return (
    <section className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <StepBadge step={1}>{"貼上 AI 輸出的文字"}</StepBadge>
      <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
        {"貼上含有 \\u{DB40}\\u{DDxx} 跳脫序列的文字（AI 模型輸出的格式），工具會自動將其轉換為隱藏的 IVS 編碼。"}
      </p>
      <textarea
        className="mt-4 w-full resize-none rounded-md border border-border bg-muted/50 p-4 font-mono text-sm text-card-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/20"
        rows={4}
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        placeholder={"貼上 AI 輸出的文字，例如：她\\u{DB40}\\u{DDE0}讀\\u{DB40}\\u{DDE0}..."}
      />
    </section>
  )
}
