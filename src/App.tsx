import { useId, useRef, useState, type RefObject } from 'react'
import './App.css'
import type { Contact } from './contact.types'
import { ContactsList } from './ContactList'

function App() {
  const [contactsList, setContactsList] = useState<Array<Contact>>([])
  const count: RefObject<number> = useRef<number>(1)
  const [name, setName] = useState<string>("")
  const [city, setCity] = useState<string>("")

  const nameId: string = useId()
  const cityId: string = useId()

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

  return (
    <>
      <header className="app-header">
        <h1>Contact book</h1>
        <p>Keep track of where your friends live</p>
      </header>

      <main className="app-main">
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor={nameId}>Name:</label>
            <input required type='text' id={nameId} name={nameId} value={name} onChange={(event) => setName(event.target.value)}/>
          </div>

          <div className="form-group">
            <label htmlFor={cityId}>City:</label>
            <input required type='text' id={cityId} name={cityId} value={city} onChange={(event) => setCity(event.target.value)} />
          </div>

          <button type='submit' className="btn btn-submit">Add Contact</button>
        </form>
      </main>
      
      <section className="contacts-list-section">
        <ContactsList list={contactsList} onDeleteContact={handleDeleteContact} onEditContact={handleEditContact} />
      </section>
    </>
  )
}

export default App
