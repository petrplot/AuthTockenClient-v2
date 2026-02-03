import React from "react";
import ContactList from "../components/ContactList";

const Main: React.FC = () => {
  // На уровне страницы можно задать заголовок вкладки
  // useEffect(() => { document.title = "Мои контакты" }, []);

  return (
    <main style={{ padding: '20px' }}>
      <h1>Ваши контакты</h1>
      <ContactList />
    </main>
  );
};

export default Main;
