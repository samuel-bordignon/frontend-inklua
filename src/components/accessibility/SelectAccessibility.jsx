'use client'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useEffect, useState } from "react"
import { useAccessibilityContext } from "@/contexts/AccessibilityContext"

export default function SelectAccessibility({ onChange, data }) {
  const { highContrastDark, highContrastLight } = useAccessibilityContext()
  const [selectedOption, setSelectedOption] = useState("")
  useEffect(() => { setSelectedOption(data?.nome_select || "") }, [data])
  const triggerClass = [
    "!h-13 w-full px-4 rounded-xl border-2 text-base font-medium",
    highContrastDark
      ? "bg-black text-white border-white"
      : highContrastLight
        ? "bg-white text-[#051b44] border-[#051b44]"  
        : "bg-white text-[#051b44] border-[#CDD1DB]",
  ].join(" ")

  return (
    <div className={`col-span-2 text-base ${highContrastDark ? "text-white" : "text-azul-principal-950"} font-medium flex flex-col gap-3 my-2`}>
      <label>Filtros Para Daltonismo</label>

      <Select
        value={selectedOption}
        onValueChange={(value) => {
          setSelectedOption(value)
          const option = data?.options.find((o) => o.value === value)
          onChange?.(option)
        }}
      >
        <SelectTrigger className={triggerClass}>
          <SelectValue placeholder="Selecionar" />
        </SelectTrigger>
        <SelectContent
          className={`${highContrastDark ? "bg-black text-white border-white" : highContrastLight ? "bg-white text-[#051b44] border-[#051b44]" : ""}`}
        >
          {data?.options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
