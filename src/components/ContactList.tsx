import type { Contact } from "../contact.types"
import { useContactsStore } from "../stores/useContactsStore"
import { ContactItem } from "./ContactItem"

function ContactsList() {
  const { contactsList } = useContactsStore()

  if (contactsList.length === 0)
    return

  return <section className="contacts-list-wrapper">
        <h2>Contacts</h2>
        <ul>
          {
            contactsList.map((contact: Contact) => {
              return <ContactItem contact={contact} key={contact.id} />
            })
          }
        </ul>
      </section>
}

export { ContactsList }