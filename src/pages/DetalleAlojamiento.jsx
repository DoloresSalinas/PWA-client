import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./DetalleAlijamiento.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export default function DetalleAlojamiento() {
  const location = useLocation();
  const navigate = useNavigate();
  const { usuarioId } = location.state || {};
  useEffect(() => {
    if (!usuarioId) {
      alert("Debes iniciar sesión");
      navigate("/login");
    }
  }, [usuarioId]);

  console.log("Usuario logueado en DA:", usuarioId);
  const { id } = useParams();
  const [alojamiento, setAlojamiento] = useState(null);

  useEffect(() => {
    const cargarAlojamiento = async () => {
      try {
        const res = await axios.get(`http://localhost:3001/al/${id}`);
        setAlojamiento(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    cargarAlojamiento();
  }, [id]);

  if (!alojamiento) return <p className="loading">Cargando...</p>;

  return (
  <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
    
    {/* Header */}
    <Header />
      
      {/* Lista de propiedades */}
      <main className="detalle-container">
        <div className="detalle-container">
        <h1>{alojamiento.titulo}</h1>

        <div className="detalle-info">
          <p><strong>Tipo:</strong> {alojamiento.tipo}</p>
          <p><strong>Ubicación:</strong> {alojamiento.direccion}, {alojamiento.ciudad}, {alojamiento.pais}</p>
          <p><strong>Precio base:</strong> ${alojamiento.precio_base}</p>
          <p><strong>Disponibilidad:</strong> {alojamiento.disponible ? "Disponible" : "No disponible"}</p>
          <p><strong>Descripción:</strong> {alojamiento.descripcion}</p>
        </div>

        <div className="detalle-imagenes">
            {alojamiento.imagenes.map((img, index) => (
              <div key={index} className="imagen-item">
                <img
                  src={img.url || img}  // img puede ser string o objeto {url, descripcion}
                  alt={img.descripcion || `Imagen ${index + 1}`}
                />
                {img.descripcion && <p>{img.descripcion}</p>}
              </div>
            ))}
          </div>
        </div>
      </main>
    {/* Footer */}
    <Footer />    
    </div>

    
  );
}
