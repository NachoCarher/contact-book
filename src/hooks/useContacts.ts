import { useState, type RefObject, useRef } from "react"
import type { Contact } from "../contact.types"

export default function useContacts() {
  const [contactsList, setContactsList] = useState<Array<Contact>>([])
  const count: RefObject<number> = useRef<number>(1)
  const [name, setName] = useState<string>("")
  const [city, setCity] = useState<string>("")
  
  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>): void {
    event.preventDefault()

    const contact: Contact = {name: name, city: city, id: count.current}

    count.current++

    setContactsList((state) => [...state, contact])
    setName("")
    setCity("")
  }

  function handleDeleteContact(id: number | null | undefined) {
    if (id)
      setContactsList(contactsList.filter((el) => el.id !== id))
  }

  function handleEditContact(editedContact: Contact) {
    const listWithUpdatedContact: Contact[] = contactsList.map((contact) => {
      if (contact.id === editedContact.id)
        return editedContact
      else
        return contact
    })

    setContactsList(listWithUpdatedContact)
  }

  return {
    contactsList,
    name,
    city,
    setName,
    setCity,
    handleSubmit, 
    handleDeleteContact,
    handleEditContact
  }
}