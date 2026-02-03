import React, { useState } from "react";
import LoginForm from "../components/LoginForm";
import RegisterForm from "../components/RegisterForm";
import st from "./Auth.module.scss"; // Не забывай про стили!

const Auth: React.FC = () => {
  // Используем более понятное имя стейта
  const [isRegisterMode, setIsRegisterMode] = useState(false);

  return (
    <div className={st.authPage}>
      <section className={st.container}>
        {isRegisterMode ? (
          <RegisterForm onToggleMode={() => setIsRegisterMode(false)} />
        ) : (
          <LoginForm onToggleMode={() => setIsRegisterMode(true)} />
        )}
        
        {/* Можно вынести кнопку переключения сюда, если формы одинаковые по дизайну */}
        <div className={st.toggleAction}>
          <button onClick={() => setIsRegisterMode(!isRegisterMode)}>
            {isRegisterMode ? "Уже есть аккаунт? Войти" : "Нет аккаунта? Регистрация"}
          </button>
        </div>
      </section>
    </div>
  );
};

export default Auth;
