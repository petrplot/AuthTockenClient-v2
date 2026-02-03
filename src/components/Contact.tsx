import { useContext, useState } from "react";
import { observer } from "mobx-react-lite";
import { Context } from "../main";
import type { IContact } from "../models/IContact";
import UpdateContactForm from "./UpdateContactForm";

interface ContactProps {
  contact: IContact; // Используем готовую модель
}

const Contact = observer(({ contact }: ContactProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { contactStore } = useContext(Context);

  const handleRemove = () => {
    // Простейшее подтверждение — признак заботы о пользователе
    if (window.confirm(`Удалить контакт ${contact.name}?`)) {
      contactStore.deleteContact(contact.id);
    }
  };

  return (
    <div style={{ borderBottom: '1px solid #ccc', padding: '10px' }}>
      <div>
        <strong>{contact.name}</strong>
        <p>{contact.phone}</p>
      </div>

      <button onClick={() => setIsModalOpen(true)}>Изменить</button>
      <button onClick={handleRemove} style={{ color: 'red' }}>Удалить</button>

      {/* Условный рендеринг: форма появляется в DOM только при нажатии */}
      {isModalOpen && (
        <UpdateContactForm 
          active={isModalOpen} 
          setActive={setIsModalOpen} 
          contact={contact} 
        />
      )}
    </div>
  );
});

export default Contact;
