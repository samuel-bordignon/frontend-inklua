import { useEffect } from "react"

type Modifiers = {
  ctrl?: boolean
  alt?: boolean
  shift?: boolean
  meta?: boolean
}

export function useKeyPress(
  key: string,
  modifiers: Modifiers = {},
  callback: () => void
) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() === key.toLowerCase() &&
        Object.entries(modifiers).every(
          ([mod, required]) => !required || event[`${mod}Key` as keyof KeyboardEvent]
        )
      ) {
        callback()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [key, callback, modifiers])
}
