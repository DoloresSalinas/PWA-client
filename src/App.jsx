import { Routes, Route } from "react-router-dom";
import Splash from "./components/Splash";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./components/Home";
import HomeLog from "./components/HomeLog";
import DetalleAlojamiento from "./pages/DetalleAlojamiento";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/homeLog/:id" element={<HomeLog />} />
      <Route path="/alojamiento/:id" element={<DetalleAlojamiento />} />
    </Routes>
  );
}

export default App;
