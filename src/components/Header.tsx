import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { observer } from "mobx-react-lite";
import { Context } from "../main";

const Header: React.FC = observer(() => {
  const { userStore, contactStore } = useContext(Context);
  const navigate = useNavigate();

 const handleLogout = async () => {
  await userStore.logout();
  contactStore.clearStore(); // Этого достаточно, он обнулит всё внутри
  navigate("/auth");
};

  return (
    <header style={{ display: 'flex', gap: '20px', padding: '10px', background: '#f4f4f4' }}>
      <nav>
        <Link to="/">Главная</Link>
      </nav>

      <div style={{ marginLeft: 'auto' }}>
        {userStore.isAuth ? (
          <>
            <span style={{ marginRight: '10px' }}>{userStore.user?.email}</span>
            <button onClick={handleLogout}>Выйти</button>
          </>
        ) : (
          <Link to="/auth">Войти</Link>
        )}
      </div>
    </header>
  );
});

export default Header;
