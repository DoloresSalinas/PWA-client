import { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";
import axios from "axios";

export default function Register() {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    // Validaciones
    const nombreRegex = /^[a-zA-ZáéíóúÁÉÍÓÚ\s]{2,}$/;
    const apellidoRegex = /^[a-zA-ZáéíóúÁÉÍÓÚ\s]{2,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const telefonoRegex = /^\d{10,15}$/; // solo números, 10 a 15 dígitos
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$/; 
    // al menos 6 caracteres, 1 mayúscula, 1 minúscula, 1 número

    if (!nombreRegex.test(nombre)) return alert("Nombre inválido (solo letras, mínimo 2 caracteres)");
    if (!apellidoRegex.test(apellido)) return alert("Apellido inválido (solo letras, mínimo 2 caracteres)");
    if (!emailRegex.test(email)) return alert("Correo electrónico inválido");
    if (!telefonoRegex.test(telefono)) return alert("Teléfono inválido (solo números, 10 a 15 dígitos)");
    if (!passwordRegex.test(password)) return alert("Contraseña inválida (mínimo 6 caracteres, 1 mayúscula, 1 minúscula, 1 número)");

    // Si pasa todas las validaciones
    console.log({ nombre, apellido, email, telefono, password });

      try {
    const res = await axios.post("http://localhost:3001/register", {
      nombre, apellido, email, telefono, password
    });

    console.log(res.data);
    alert("Usuario registrado con éxito!");
    // redirigir al login
  } catch (err) {
    console.error(err);
    alert(err.response?.data?.error || "Error al registrar usuario");
  }
    // aquí iría la llamada al backend
  };

  return (
    <div className="auth-container">
      <div className="auth-overlay"></div>
      <div className="auth-card">
        <h2>Registro</h2>
        <form onSubmit={handleRegister}>
          <input 
            type="text" 
            placeholder="Nombre" 
            value={nombre} 
            onChange={e => setNombre(e.target.value)} 
            required
          />
          <input 
            type="text" 
            placeholder="Apellido Paterno" 
            value={apellido} 
            onChange={e => setApellido(e.target.value)} 
            required
          /> 
          <input 
            type="email" 
            placeholder="Correo electrónico" 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            required
          />
          <input 
            type="tel" 
            placeholder="Teléfono" 
            value={telefono} 
            onChange={e => setTelefono(e.target.value)} 
            required
          />
          <input 
            type="password" 
            placeholder="Contraseña" 
            value={password} 
            onChange={e => setPassword(e.target.value)} 
            required
          />
          <button type="submit">Registrarse</button>
        </form>
        <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
      </div>
    </div>
  );
}
