import { useId, useRef, type ChangeEvent, type RefObject, type SubmitEvent} from 'react'
import './App.css'
import { ContactsList } from './components/ContactList'
import type { Contact } from './contact.types'
import { useContactsStore } from "./stores/useContactsStore"
import { useContactForm } from './hooks/useContactForm'
import { CONTACT_CONSTRAINTS } from './utils/constants'

function App() {
  const count: RefObject<number> = useRef<number>(1)
  const { addContact } = useContactsStore()
  const { name, city, setName, setCity } = useContactForm(null)
  const nameId: string = useId()
  const cityId: string = useId()

  function handleSubmit(event: SubmitEvent<HTMLFormElement>): void {
    event.preventDefault()
    
    if (name && city) {
      const newContact: Contact = {
        id: count.current,
        name: name,
        city: city
      }

      addContact(newContact)
      count.current++
      setName("")
      setCity("")
    }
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
            <input maxLength={CONTACT_CONSTRAINTS.NAME_MAX_LENGTH} required type='text' id={nameId} name={nameId} value={name} onChange={(event: ChangeEvent<HTMLInputElement>) => setName(event.target.value)} />
          </div>

          <div className="form-group">
            <label htmlFor={cityId}>City:</label>
            <input maxLength={CONTACT_CONSTRAINTS.CITY_MAX_LENGTH} required type='text' id={cityId} name={cityId} value={city} onChange={(event: ChangeEvent<HTMLInputElement>) => setCity(event.target.value)} />
          </div>

          <button type='submit' className="btn btn-submit">Add Contact</button>
        </form>
      </main>
      
      <section className="contacts-list-section">
        <ContactsList />
      </section>
    </>
  )
}

export default App
