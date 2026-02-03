import { memo } from "react";

const Footer = memo(() => {
  return (
    <footer style={{ marginTop: '20px', padding: '10px', textAlign: 'center', color: '#666' }}>
      <hr />
      <p>&copy; {new Date().getFullYear()} My Contacts App</p>
    </footer>
  );
});

Footer.displayName = "Footer"; // Полезно для отладки, когда используешь memo

export default Footer;
