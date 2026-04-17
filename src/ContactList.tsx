import { useId, useState, type ChangeEvent } from "react"
import type { Contact } from "./contact.types"
import { useContactsStore } from "./stores/useContactsStore"
import { useContactForm } from "./hooks/useContactForm"

function ContactItem({ contact }: { contact: Contact }) {
  const [editMode, setEditMode] = useState<boolean>(false)
  const { removeContact, editContact } = useContactsStore()
  const { name, city, setName, setCity } = useContactForm(contact)
  const nameId: string = useId()
  const cityId: string = useId()

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    if (name && city) {
      const newContact: Contact = {
        id: contact.id,
        name: (name !== contact.name && name !== "") ? name : contact.name,
        city: (city !== contact.city && city !== "") ? city : contact.city
      }

      editContact(newContact)
    }

    setEditMode(false)
  }

  return (
  <li className="contact-item">
    
    {editMode ? 
      <form onSubmit={handleSubmit}>
        <div className="form-group">
            <label htmlFor={nameId}>Name:</label>
            <input type='text' id={nameId} name={nameId} value={name} onChange={(event: ChangeEvent<HTMLInputElement>) => setName(event.target.value)} />
          </div>

          <div className="form-group">
            <label htmlFor={cityId}>City:</label>
            <input type='text' id={cityId} name={cityId} value={city} onChange={(event: ChangeEvent<HTMLInputElement>) => setCity(event.target.value)} />
          </div>

          <button type='submit' className="btn btn-submit">Save</button>
      </form>
      :
      <>
        <h3>{contact.name} (#{contact.id})</h3>
        <h4>{contact.city}</h4>
      </>}

    <div className="contact-item-buttons">
      {editMode && <button className="btn btn-danger" onClick={() => removeContact(contact.id)}>Delete</button>}
      {editMode && <button className="btn" onClick={() => setEditMode(false)}>Cancel</button>}
      {!editMode && <button className="btn btn-primary" onClick={() => setEditMode((state) => !state)}>Edit</button>}
    </div>
  </li>)
}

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