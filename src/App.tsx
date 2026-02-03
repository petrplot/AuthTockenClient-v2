import React, { useContext, useEffect } from "react";
import { Outlet } from "react-router-dom"; // Используем Outlet
import { observer } from "mobx-react-lite";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { Context } from "./main";
import st from "./App.module.scss";

// Props теперь чище
interface IProp {
  children?: React.ReactNode;
}

const App = observer(({ children }: IProp) => {
  const { userStore, contactStore } = useContext(Context);
  //const navigate = useNavigate();

  // Инициализация сессии
  useEffect(() => {
    if (localStorage.getItem("token")) {
      userStore.checkAuth();
    }
  }, []);

  // Загрузка данных при изменении статуса авторизации
    useEffect(() => {
    if (userStore.isAuth && userStore.user?.id) {
      contactStore.getContacts(userStore.user.id);
    } else if (!userStore.isAuth) {
      contactStore.clearStore(); // Очищаем список при разлогине
    }
  }, [userStore.isAuth, userStore.user?.id]); 


  return (
    <div className={st.app}>
      <Header />
      <main>
        <h2>
          {userStore.isAuth && userStore.user 
              ? `Пользователь: ${userStore.user.email} авторизован` 
              : "Авторизуйтесь"
          }

        </h2>
        <hr />
        
        {/* Если ты используешь роутинг из index.tsx, 
            то дочерние компоненты попадут в Outlet */}
        {children || <Outlet />}
      </main>
      <Footer />
    </div>
  );
});

export default App;
