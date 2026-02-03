import  { type FC, useContext, useState } from "react";
import { observer } from "mobx-react-lite";
import { Context } from "../main";

interface LoginFormProps {
  onToggleMode: () => void;
}

const LoginForm: FC<LoginFormProps> = observer(({ onToggleMode }) => {
  const { userStore } = useContext(Context);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) return alert("Заполните поля");
    
    // Вызываем логин и ждем результат (если метод async в сторе)
    await userStore.login(email, password);
    
    // Очищаем только если авторизация прошла успешно
    if (userStore.isAuth) {
      setEmail("");
      setPassword("");
    }
  };

  return (
    <div className="login-form">
      <h1>Вход</h1>
      <div onKeyDown={(e) => e.key === 'Enter' && handleLogin()}>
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
          onClick={handleLogin} 
          disabled={userStore.isLoading}
        >
          {userStore.isLoading ? "Входим..." : "Отправить"}
        </button>

        <p>
          Нет аккаунта? 
          <button onClick={() => onToggleMode()} type="button">Зарегистрироваться</button>
        </p>
      </div>
    </div>
  );
});

export default LoginForm;
