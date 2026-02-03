import { type FC, useContext, useState } from "react";
import { observer } from "mobx-react-lite";
import { Context } from "../main";
import st from "./RegisterForm.module.scss";

interface RegisterFormProps {
  onToggleMode: () => void; // Теперь имя совпадает с тем, что ты передаешь
}

const RegisterForm: FC<RegisterFormProps> = observer(({ onToggleMode }) => {
  const { userStore } = useContext(Context);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegistration = async () => {
    // Мини-валидация
    if (!email.includes("@")) return alert("Введите корректный email");
    if (password.length < 4) return alert("Пароль слишком короткий");

    await userStore.registration(email, password);
    
    // Очищаем только при успехе (редирект сработает через ProtectedRoute или useEffect)
    if (userStore.isAuth) {
      setEmail("");
      setPassword("");
    }
  };

  return (
    <div className={st.container}>
      <h1>Регистрация</h1>
      <div className={st.form} onKeyDown={(e) => e.key === 'Enter' && handleRegistration()}>
        <input 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)}
          disabled={userStore.isLoading} 
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={userStore.isLoading}
        />
        <button 
          onClick={handleRegistration}
          disabled={userStore.isLoading}
        >
          {userStore.isLoading ? "Регистрация..." : "Создать аккаунт"}
        </button>
        
        <p className={st.toggleText}>
          Уже зарегистрированы? 
          <button onClick={() => onToggleMode()} type="button">Войти</button>
        </p>
      </div>
    </div>
  );
});

export default RegisterForm;
