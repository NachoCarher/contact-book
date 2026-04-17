import { useId, useRef, type RefObject } from 'react'
import './App.css'
import { ContactsList } from './ContactList'
import type { Contact } from './contact.types'
import { useContactsStore } from "./stores/useContactsStore"

function App() {
  const nameId: string = useId()
  const cityId: string = useId()
  const count: RefObject<number> = useRef<number>(1)
  const { contactsList, addContact } = useContactsStore()

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>): void {
    event.preventDefault()
    const form = new FormData(event.target)

    const name = form.get(nameId)?.toString().trim()
    const city = form.get(cityId)?.toString().trim()
    const contact: Contact = {name: name, city: city, id: count.current}

    count.current++

    addContact(contact)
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
            <input required type='text' id={nameId} name={nameId} />
          </div>

          <div className="form-group">
            <label htmlFor={cityId}>City:</label>
            <input required type='text' id={cityId} name={cityId} />
          </div>

          <button type='submit' className="btn btn-submit">Add Contact</button>
        </form>
      </main>
      
      <section className="contacts-list-section">
        <ContactsList list={contactsList} />
      </section>
    </>
  )
}

export default App
