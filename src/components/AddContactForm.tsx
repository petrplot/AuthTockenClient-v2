import React, { type FC, useContext, useState } from "react";
import { observer } from "mobx-react-lite";
import { Context } from "../main";

const AddContactForm: FC = observer(() => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const { userStore, contactStore } = useContext(Context);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Валидация "на берегу"
    if (!name.trim() || !phone.trim()) {
      return alert("Заполните все поля");
    }

    // 2. Безопасное извлечение ID
    const userId = userStore.user?.id;
    
    if (userStore.isAuth && userId) {
      try {
        await contactStore.createContact(name, phone, userId);
        // 3. Очистка только после успешного создания
        setName("");
        setPhone("");
      } catch (e) {
        console.error("Ошибка при создании контакта:", e);
      }
    } else {
      alert("Ошибка авторизации");
    }
  };

  return (
    <section style={{ marginBottom: "20px", padding: "10px", border: "1px solid #eee" }}>
      <h1>Создать контакт</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Имя контакта"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={contactStore.isLoading} // Блокируем при загрузке
        />
        <input
          placeholder="Номер телефона"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          disabled={contactStore.isLoading}
        />
        <button type="submit" disabled={contactStore.isLoading}>
          {contactStore.isLoading ? "Сохранение..." : "Добавить"}
        </button>
      </form>
    </section>
  );
});

export default AddContactForm;
