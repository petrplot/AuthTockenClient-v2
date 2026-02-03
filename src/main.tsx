import React, { createContext } from "react";
import { createRoot } from "react-dom/client"; // Новый API
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Auth from "./pages/Auth";
import Main from "./pages/Main";
import Page404 from "./pages/Page404";
import UserStore from "./store/userStore";
import ContactStore from "./store/contactStore";
import "./index.scss";

// 1. Описываем интерфейс контекста для TS
interface State {
  userStore: UserStore;
  contactStore: ContactStore;
}

// 2. Инициализируем сторы
const userStore = new UserStore();
const contactStore = new ContactStore();

export const Context = createContext<State>({
  userStore,
  contactStore,
});

const container = document.getElementById("root");
if (!container) throw new Error("Root element not found");

const root = createRoot(container);

root.render(
  <React.StrictMode>
    <Context.Provider value={{ userStore, contactStore }}>
      <BrowserRouter>
        <Routes>
          {/* Оборачиваем в App как в Layout, если App содержит Header/Footer */}
          <Route element={<App />}> 
            <Route path="/" element={<Main />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="*" element={<Page404 />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Context.Provider>
  </React.StrictMode>
);

