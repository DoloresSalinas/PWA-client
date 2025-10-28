import { useEffect, useState } from "react";
import "../components/Home.css";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function Home() {
  const navigate = useNavigate();
  const [propiedades, setPropiedades] = useState([]);
  const usuario = JSON.parse(localStorage.getItem("usuario")); 

  console.log("ID del usuario logueado:", usuario.id);

  useEffect(() => {
    const cargarUsuarios = async () => {
      try {
        const res = await axios.get('http://localhost:3001/al');
        setPropiedades(res.data);
        console.log("Usuarios cargados desde backend:", res.data);
      } catch (err) {
        console.error("Error al cargar datoss", err);
      }
    };

    cargarUsuarios();
  }, []);

  console.log(propiedades);
   
  
    return (
        <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh", display: "flex", flexDirection: "column" }}>

            {/* Header */}
            <Header />

            {/* Lista de propiedades */}
            <main className="main-content">
                <h2>Propiedades disponibles</h2>

                {propiedades.length === 0 ? (
                <p className="loading">Cargando propiedades...</p>
                ) : (
                <div className="grid-propiedades">
                    {propiedades.map(p => (
                    <div key={p.id_alojamiento} className="tarjeta">
                        <img src={p.imagenes[0]} alt="Imagen del alojamiento" />
                        <h3>{p.titulo}</h3>
                        <p><strong>Ubicación:</strong> {p.direccion}</p> 
                        <button
                          className="btn-ver"
                          onClick={() => {
                            const token = localStorage.getItem("token");
                            const usuario = JSON.parse(localStorage.getItem("usuario")); // obtiene usuario logueado

                            if (token && usuario) {
                              navigate(`/alojamiento/${p.id_alojamiento}`, {
                                state: { usuarioId: usuario.id }
                              });
                            } 
                          }}
                        >
                          Ver
                        </button>

                    </div>
                    ))}
                </div>
                )}
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
}
