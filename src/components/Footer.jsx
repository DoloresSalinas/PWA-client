export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#333", color: "white", textAlign: "center", padding: "1rem", marginTop: "auto" }}>
      <p>
        Contáctanos:{" "}
        <a href="mailto:contacto@tudominio.com" style={{ color: "white", textDecoration: "underline", marginRight: "1rem" }}>Correo electrónico: correo@gmail.com</a>
        <a href="https://wa.me/5211234567890" target="_blank" rel="noopener noreferrer" style={{ color: "white", textDecoration: "underline" }}>Teléfono: 123456789123</a>
      </p>
      <p>© 2025 Todos los derechos reservados</p>
    </footer>
  );
}
