import { useState, useId } from "react"
import type { Contact } from "../contact.types"

export function useContactForm(initialContactValue : Contact | null) {
const [name, setName] = useState(() => initialContactValue?.name ?? "")
  const [city, setCity] = useState(() => initialContactValue?.city ?? "")
  const nameId: string = useId()
  const cityId: string = useId()

  return {
    name,
    city,
    nameId,
    cityId,
    setName,
    setCity
  }
}