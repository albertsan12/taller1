import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Inicio from "./pages/Inicio";
import Productos from "./pages/Productos";
import Detalle from "./pages/Detalle";
import NoEncontrada from "./pages/NoEncontrada";
function App() {
  return (
    <>
    {/* El menú va FUERA de Routes: aparece en todas las vistas */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/producto/:id" element={<Detalle />} />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>
    </>
  );
}

export default App;