import { create } from 'zustand'
import type { Contact } from "../contact.types"

interface ContactState {
  contactsList: Array<Contact>
  removeContact: (contactId: number | null) => void,
  addContact: (newContact: Contact) => void,
  editContact: (editedContact: Contact) => void,
}

export const useContactsStore = create<ContactState>((set) => ({
  contactsList: [],
  removeContact: (contactId) => set((state) => {
    if (contactId)
      return {
        contactsList: state.contactsList.filter((cont: Contact) => cont.id !== contactId)
      }
    else
      return {}
  }),
  addContact: (newContact) => set((state) => ({
    contactsList: [...state.contactsList, newContact]
  })),
  editContact: (editedContact) => set((state) => {
      const listWithUpdatedContact: Array<Contact> = state.contactsList.map((contact: Contact) => {
      if (contact.id === editedContact.id)
        return editedContact
      else
        return contact
    })

    return { contactsList: [...listWithUpdatedContact]}
  })
}))




