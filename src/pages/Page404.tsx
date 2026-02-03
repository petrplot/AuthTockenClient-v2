import { Link } from "react-router-dom";

const Page404 = () => {
  return (
    <main style={{ textAlign: "center", padding: "50px" }}>
      <h1>404</h1>
      <p>Упс! Страница, которую вы ищете, не существует.</p>
      <Link 
        to="/" 
        style={{ color: "#007bff", textDecoration: "underline" }}
      >
        Вернуться на главную
      </Link>
    </main>
  );
};

export default Page404;
