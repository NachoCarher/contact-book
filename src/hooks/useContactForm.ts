import { useState, useId } from "react"
import type { Contact } from "../contact.types"

export function useContactForm( initialContactValue : Contact | null) {
const [name, setName] = useState(() => { 
    if (initialContactValue?.name)
      return initialContactValue.name
  })
  const [city, setCity] = useState(() => { 
    if (initialContactValue?.city)
      return initialContactValue.city
  })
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