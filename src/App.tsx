import { useId, useRef, useState, type RefObject } from 'react'
import './App.css'

type Contact = {
  name: string | null | undefined,
  city: string | null | undefined,
  id: number | null | undefined
}

function ContactItem({ contact, onDeleteContact }: { contact: Contact, onDeleteContact: (id: number | null | undefined) => void }) {
  const [editMode, setEditMode] = useState<boolean>(false)

  return (
  <li style={{ border: "1px solid black", padding: "1rem", marginBottom: ".5rem"}}>
    
    {editMode ? 
      <form>
        {/* formulario para editar nombre y ciudad */}
      </form>
      :
      <>
        <h3>{contact.name} (#{contact.id})</h3>
        <h4>{contact.city}</h4>
      </>}

    {editMode && <button onClick={() => onDeleteContact(contact.id)}>Delete</button>}
    {editMode && <button onClick={() => setEditMode(false)}>Cancel</button>}
    {!editMode && <button onClick={() => setEditMode((state) => !state)}>Edit</button>}
  </li>)
}

function ContactsList({ list, onDeleteContact }: { list: Array<Contact>, onDeleteContact: (id: number | null | undefined) => void }) {
  if (list.length === 0)
    return

  return <section>
        <h2>Mockeados</h2>
        <ul style={{ padding: "1rem"}}>
          {
            list.map((contact: Contact) => {
              return <ContactItem contact={contact} onDeleteContact={onDeleteContact} key={contact.id}/>
            })
          }
        </ul>
      </section>
}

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

  return (
    <>
      <header>
        <h1>Contact book</h1>
        <p>Keep track of where your friends live</p>
      </header>

      <main>
        <form onSubmit={handleSubmit}>
          <label htmlFor={nameId}>Name:</label>
          <input required type='text' id={nameId} name={nameId} value={name} onChange={(event) => setName(event.target.value)}/>

          <label htmlFor={cityId}>City:</label>
          <input required type={cityId} id='city' name={cityId} value={city} onChange={(event) => setCity(event.target.value)} />

          <button type='submit'>Add</button>
        </form>
      </main>
      
      <ContactsList list={contactsList} onDeleteContact={handleDeleteContact} />
    </>
  )
}

export default App
