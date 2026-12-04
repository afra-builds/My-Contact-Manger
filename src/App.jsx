import { useState , useEffect } from 'react'
import{Routes, Route, useNavigate} from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import './App.css'
import ContactCard from './components/ContactCard.jsx'
import ContactForm from './components/ContactForm.jsx'
import Home from './pages/Home.jsx';
function App() {
  const [contacts, setContacts] = useState([]);
  const [search ,setSearch] = useState("");
  const [editingContact, setEditingContact] = useState(null);
  const navigate = useNavigate();
  function addContact(newContact) {
    setContacts((prevContacts) => [...prevContacts, { ...newContact, id: Date.now() }])
  }
  const deleteContact = (id) => {
  setContacts((prevContacts) =>
    prevContacts.filter((contact) => contact.id !== id)
  );
  
};
const updateContact =(updatedContact) => {
  setContacts((prevContacts) =>
    prevContacts.map((contact) =>
      contact.id === updatedContact.id ? updatedContact : contact
    )
  );
};
const editContact = (id) => {
  const selectedContact = contacts.find((contact) => contact.id === id);
  setEditingContact(selectedContact);
  navigate("/AddContact");
};
  const [loading, setloading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => {
      if(!response.ok){
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then(data =>{ 
      setContacts(data)
    })
    .catch(error => {
      setError(error.message);
    })
    .finally(() => {
      setloading(false);
    });
  },[]);
  const totalContacts = contacts.length;
  const totalFavorites = contacts.filter((contact) => contact.favorite).length;
  const totalCategories = new Set(contacts.map((contact) => contact.category || "others")).size;
return (
  <>
    <Navbar />

    <Routes>
      <Route
        path="/"
        element={<Home
          totalContacts={totalContacts}
          totalFavorites={totalFavorites}
          totalCategories={totalCategories}
        />}
      />

      <Route
        path="/AddContact"
        element={<ContactForm addContact={addContact}
        editingContact={editingContact}
        updateContact={updateContact}
         />}
      />
      <Route
        path="/contacts"
        element={
          <>
            <input
            className="search-input"
              type="text"
              placeholder="Search contacts"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {loading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}
            <div className="contacts-grid">
            {contacts
              .filter((contact) =>
                contact.name.toLowerCase().includes(search.toLowerCase()) ||
                contact.email.toLowerCase().includes(search.toLowerCase())
              )
              .map((contact) => (
                <ContactCard
                  id={contact.id}
                  key={contact.id}
                  name={contact.name}
                  email={contact.email}
                  category={contact.category || "others"}
                  favorite={contact.favorite}
                  deleteContact={deleteContact}
                  onEdit={editContact}
                />
              ))}
          </div>
      </>
        }
      />
    </Routes>
  </>

);
}
export default App;