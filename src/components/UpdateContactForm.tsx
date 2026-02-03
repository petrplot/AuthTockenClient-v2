import React, { type FC, useContext, useState, useEffect } from "react";
import { observer } from "mobx-react-lite";
import { Context } from "../main";
import type { IContact } from "../models/IContact";
import st from "./UpdateContactForm.module.scss";

interface UpdateContactProps {
  contact: IContact;
  active: boolean;
  setActive: (bool: boolean) => void;
}

const UpdateContactForm: FC<UpdateContactProps> = observer(({ contact, active, setActive }) => {
  const [name, setName] = useState(contact.name);
  const [phone, setPhone] = useState(contact.phone);
  const { contactStore } = useContext(Context);

  // Важно: обновляем локальный стейт, если пропсы изменились при открытии
  useEffect(() => {
    if (active) {
      setName(contact.name);
      setPhone(contact.phone);
    }
  }, [active, contact]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Чтобы страница не перезагрузилась
    if (!name.trim() || !phone.trim()) return alert("Заполните все поля");
    
    contactStore.updateContact(name, phone, contact.id);
    setActive(false);
  };

  if (!active) return null; // Не рендерим лишнее, если скрыто

  return (
    <div className={`${st.modal} ${st.active}`} onClick={() => setActive(false)}>
      <div className={st.content} onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <h1>Изменить контакт</h1>
          <input
            placeholder="Имя контакта"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            placeholder="Номер телефона"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <div className={st.actions}>
            <button type="submit">Сохранить</button>
            <button type="button" onClick={() => setActive(false)}>Отмена</button>
          </div>
        </form>
      </div>
    </div>
  );
});

export default UpdateContactForm;
