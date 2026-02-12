"use client"

import { useState, useCallback, useMemo, useEffect } from "react"
import { Languages } from "lucide-react"
import { parseIVSText, buildOutputText } from "@/lib/ivs-dict"
import { TextInputSection } from "./text-input-section"
import { PreviewSection } from "./preview-section"

// Default example: uses the buttaiwan IVS spec range (U+E01E0+)
// In UTF-16 surrogates: U+E01E0 = DB40/DDE0, U+E01E1 = DB40/DDE1, etc.
const defaultIVSText =
  "她\\u{DB40}\\u{DDE0}讀\\u{DB40}\\u{DDE0}著\\u{DB40}\\u{DDE4}讀\\u{DB40}\\u{DDE0}著\\u{DB40}\\u{DDE4}就\\u{DB40}\\u{DDE0}睡\\u{DB40}\\u{DDE0}著\\u{DB40}\\u{DDE1}了\\u{DB40}\\u{DDE4}。第\\u{DB40}\\u{DDE0}一\\u{DB40}\\u{DDE0}次\\u{DB40}\\u{DDE0}買\\u{DB40}\\u{DDE0}了\\u{DB40}\\u{DDE4}一\\u{DB40}\\u{DDE0}個\\u{DB40}\\u{DDE0}人\\u{DB40}\\u{DDE0}可\\u{DB40}\\u{DDE0}以\\u{DB40}\\u{DDE0}使\\u{DB40}\\u{DDE0}用\\u{DB40}\\u{DDE0}的\\u{DB40}\\u{DDE0}牛\\u{DB40}\\u{DDE0}排\\u{DB40}\\u{DDE0}一\\u{DB40}\\u{DDE0}客\\u{DB40}\\u{DDE0}餐\\u{DB40}\\u{DDE0}券\\u{DB40}\\u{DDE0}。"

export function IVSTool() {
  const [mounted, setMounted] = useState(false)
  const [rawInput, setRawInput] = useState(defaultIVSText)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const parsed = useMemo(() => parseIVSText(rawInput), [rawInput])

  const handleTextChange = useCallback((newText: string) => {
    setRawInput(newText)
  }, [])

  const handleCopy = useCallback(() => {
    const outputText = buildOutputText(parsed)

    // Use the Clipboard API with fallback
    if (navigator.clipboard && typeof ClipboardItem !== 'undefined') {
      const htmlContent = `<span style="font-family: 'TW-Sung-Plus', 'BpmfGenSenRounded', '源樣注音明體', '字嗨注音標楷', sans-serif;">${outputText}</span>`
      const blob = new Blob([htmlContent], { type: 'text/html' })
      const textBlob = new Blob([outputText], { type: 'text/plain' })
      navigator.clipboard.write([
        new ClipboardItem({
          'text/html': blob,
          'text/plain': textBlob,
        })
      ]).then(() => {
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }).catch(() => {
        // Fallback to execCommand
        fallbackCopy(outputText)
      })
    } else {
      fallbackCopy(outputText)
    }
  }, [parsed])

  const fallbackCopy = useCallback((text: string) => {
    const handler = (e: ClipboardEvent) => {
      e.clipboardData?.setData("text/plain", text)
      e.preventDefault()
    }
    document.addEventListener("copy", handler)
    try {
      const ta = document.createElement("textarea")
      ta.value = "x"
      ta.style.position = "fixed"
      ta.style.left = "-9999px"
      document.body.appendChild(ta)
      ta.select()
      document.execCommand("copy")
      document.body.removeChild(ta)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } finally {
      document.removeEventListener("copy", handler)
    }
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background px-4 py-8 md:px-6 md:py-12">
        <div className="mx-auto max-w-2xl space-y-6">
          <header className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Languages size={22} />
              </div>
              <div className="h-7 w-56 animate-pulse rounded bg-muted" />
            </div>
            <div className="h-4 w-full animate-pulse rounded bg-muted" />
          </header>
          <div className="h-24 animate-pulse rounded-lg border border-border bg-muted/40" />
          <div className="h-48 animate-pulse rounded-lg border border-border bg-muted/40" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background px-4 py-8 md:px-6 md:py-12">
      <div className="mx-auto max-w-2xl space-y-6">
        <header className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Languages size={22} />
            </div>
            <h1 className="text-xl font-bold text-foreground md:text-2xl text-balance">
              {"注音 IVS 編碼轉換工具"}
            </h1>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {"貼上 AI 輸出的含 \\u{XXXX} 跳脫序列文字，工具會自動將其轉換為隱藏的 IVS 編碼。複製後貼到使用注音字型的文件中即可顯示正確讀音。"}
          </p>
        </header>

        <TextInputSection text={rawInput} onTextChange={handleTextChange} />

        <PreviewSection
          parsed={parsed}
          copied={copied}
          onCopy={handleCopy}
        />

        <p className="text-center text-xs text-muted-foreground">
          {"支援 buttaiwan 注音 IVS 字型規格（U+E01E0 起） · 自動解碼跳脫序列 · 保留完整 IVS 編碼於剪貼簿"}
        </p>
      </div>
    </div>
  )
}
