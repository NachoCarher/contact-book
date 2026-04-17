import { useState } from "react"
import type { Contact } from "../contact.types"

export function useContactForm(initialContactValue : Contact | null) {
  const [name, setName] = useState(() => initialContactValue?.name ?? "")
  const [city, setCity] = useState(() => initialContactValue?.city ?? "")

  return {
    name,
    city,
    setName,
    setCity
  }
}