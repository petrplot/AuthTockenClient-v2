import { useContext } from "react";
import { observer } from "mobx-react-lite";
import { Context } from "../main";
import Contact from "./Contact";
import AddContactForm from "./AddContactForm";

const ContactList = observer(() => {
  const { contactStore } = useContext(Context);

  return (
    <section>
      <AddContactForm />
      
      <div style={{ margin: '20px 0' }}>
        <input 
          placeholder="Поиск контактов..." 
          value={contactStore.searchQuery}
          onChange={(e) => contactStore.setSearchQuery(e.target.value)}
          style={{ width: '100%', padding: '8px' }}
        />
      </div>

      <h3>Контактов найдено: {contactStore.count}</h3>
      
      {contactStore.filteredContacts.map((contact) => (
        <Contact key={contact.id} contact={contact} />
      ))}
    </section>
  );
});


export default ContactList;
