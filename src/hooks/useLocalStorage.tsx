import { getLocalStorage, setLocalStorage } from "@/utils/storage"
import { useEffect, useState } from "react"

export const useLocalStorage = <T,>(key: string, initialValue: T) => {
  const [value, setValue] = useState<T | null>(initialValue)

  // Reidrata quando o componente monta (apenas no client)
  useEffect(() => {
    if (typeof window === "undefined") return
    const item = getLocalStorage(key)
    item ? setValue(item) : setValue(initialValue)
  }, [key])

  // Sempre salva ao mudar
  useEffect(() => {
    if (typeof window === "undefined") return
    setLocalStorage(key, value)
  }, [key, value])

  return [value, setValue] as const
}
