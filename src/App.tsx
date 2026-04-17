import { useId } from 'react'
import './App.css'
import { ContactsList } from './ContactList'
import useContacts from './hooks/useContacts'

function App() {
  const { name, city, contactsList, handleSubmit, setName, setCity, handleDeleteContact, handleEditContact } = useContacts()
  const nameId: string = useId()
  const cityId: string = useId()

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
