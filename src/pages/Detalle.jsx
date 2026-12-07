import { useParams, Link, useNavigate } from "react-router-dom";
import { useLocalStorage } from "../hooks/useLocalStorage";

function Detalle() {
    const { id } = useParams(); // llega SIEMPRE como texto
    const navigate = useNavigate();
    const [productos] = useLocalStorage("productos", []);
    const producto = productos.find((p) => p.id === Number(id));
    // Early return: el id puede no existir
    if (!producto) {
        return (
            <div className="container">
                <div className="alert alert-warning">
                    No encontramos un producto con el identificador <b>{id}</b>.
                </div>
                <Link className="btn btn-dark" to="/productos">Volver al catálogo</Link>
            </div>
        );
    }

    return (
        <div className="container">
            <div className="card shadow-sm">
                <div className="card-body">
                    <span className="badge bg-secondary">{producto.categoria}</span>
                    <h2 className="mt-2">{producto.nombre}</h2>
                    
                    <dl className="row mt-4 mb-0">
                        <dt className="col-sm-3">Precio</dt>
                        <dd className="col-sm-9">${producto.precio.toLocaleString("es-CL")}</dd>

                        <dt className="col-sm-3">Stock</dt>
                        <dd className="col-sm-9">{producto.stock} unidades</dd>

                        <dt className="col-sm-3">Valor en bodega</dt>
                        <dd className="col-sm-9">
                            ${(producto.precio * producto.stock).toLocaleString("es-CL")}
                        </dd>
                    </dl>
                </div>

                <div className="card-footer bg-white">
                    <button className="btn btn-outline-dark" onClick={() => navigate(-1)}>
                        Volver
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Detalle;