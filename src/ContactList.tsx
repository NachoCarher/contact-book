import { useId, useState } from "react"
import type { Contact } from "./contact.types"
import { useContactsStore } from "./stores/useContactsStore"

function ContactItem({ contact }: { contact: Contact }) {
  const [editMode, setEditMode] = useState<boolean>(false)
  const nameId: string = useId()
  const cityId: string = useId()
  const { removeContact, editContact } = useContactsStore()

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const form: FormData = new FormData(event.target)
    const newName = form.get(nameId)?.toString().trim()
    const newCity = form.get(cityId)?.toString().trim()

    if (newName || newCity) {
      const newContact: Contact = {
        id: contact.id,
        name: (newName !== contact.name && newName !== "") ? newName : contact.name,
        city: (newCity !== contact.city && newCity !== "") ? newCity : contact.city
      }

      editContact(newContact)
    }

    setEditMode(false)
  }

  function handleDeleteContact(id: number | null | undefined) {
    if (id)
      removeContact(id)
  }

  return (
  <li className="contact-item">
    
    {editMode ? 
      <form onSubmit={handleSubmit}>
        <div className="form-group">
            <label htmlFor={nameId}>Name:</label>
            <input type='text' id={nameId} name={nameId} />
          </div>

          <div className="form-group">
            <label htmlFor={cityId}>City:</label>
            <input type='text' id={cityId} name={cityId} />
          </div>

          <button type='submit' className="btn btn-submit">Save</button>
      </form>
      :
      <>
        <h3>{contact.name} (#{contact.id})</h3>
        <h4>{contact.city}</h4>
      </>}

    <div className="contact-item-buttons">
      {editMode && <button className="btn btn-danger" onClick={() => handleDeleteContact(contact.id)}>Delete</button>}
      {editMode && <button className="btn" onClick={() => setEditMode(false)}>Cancel</button>}
      {!editMode && <button className="btn btn-primary" onClick={() => setEditMode((state) => !state)}>Edit</button>}
    </div>
  </li>)
}

function ContactsList({ list }: { list: Array<Contact> }) {
  if (list.length === 0)
    return

  return <section className="contacts-list-wrapper">
        <h2>Contacts</h2>
        <ul>
          {
            list.map((contact: Contact) => {
              return <ContactItem contact={contact} key={contact.id} />
            })
          }
        </ul>
      </section>
}

export { ContactsList }