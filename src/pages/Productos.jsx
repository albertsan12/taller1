import { useLocalStorage } from "../hooks/useLocalStorage";
import ProductoCard from "../components/ProductoCard";
import ProductoForm from "../components/ProductoForm";

const INICIALES = [
  { id: 1, nombre: "Teclado mecánico", categoria: "Periféricos", precio: 39990, stock: 12 },
  { id: 2, nombre: "Monitor 24\"", categoria: "Monitores", precio: 129990, stock: 5 },
  { id: 3, nombre: "Mouse inalámbrico", categoria: "Periféricos", precio: 14990, stock: 0 },
];

const soloValidos = (datos) =>
  Array.isArray(datos)
    ? datos.filter((p) => p && typeof p.nombre === "string" && p.id)
    : INICIALES;

function Productos() {
  const [productos, setProductos] = useLocalStorage(
    "productos",
    INICIALES,
    soloValidos
  );

  const eliminar = (id) => {
    if (!window.confirm("¿Eliminar este producto?")) return;
    setProductos(productos.filter((p) => p.id !== id));
  };

  const agregar = (nuevo) => {
    setProductos([...productos, nuevo]);
  };

  const cambiarStock = (id, delta) => {
    setProductos(
      productos.map((p) => {
        if (p.id !== id) return p;
        const nuevo = p.stock + delta;
        if (nuevo < 0) return p;
        return { ...p, stock: nuevo };
      })
    );
  };

  return (
    <div className="container">
      <h2 className="mb-4">Catálogo ({productos.length})</h2>

      <ProductoForm onAgregar={agregar} />

      {productos.length === 0 && (
        <div className="alert alert-secondary">
          Todavía no hay productos. Agrega el primero con el formulario.
        </div>
      )}

      <div className="row">
        {productos.map((p) => (
          <ProductoCard
            key={p.id}
            producto={p}
            onEliminar={eliminar}
            onStock={cambiarStock}
          />
        ))}
      </div>
    </div>
  );
}

export default Productos;