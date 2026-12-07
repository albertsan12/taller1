import { Link } from "react-router-dom";

function ProductoCard({ producto, onEliminar }) {
    const { id, nombre, categoria, precio, stock } = producto;
    const agotado = stock === 0;
    
    return (
        <div className="col-12 col-md-6 col-lg-4 mb-4">
            <div className="card h-100 shadow-sm">
                <div className="card-body">
                    <span className="badge bg-secondary mb-2">{categoria}</span>
                    <h5 className="card-title">{nombre}</h5>
                    
                    <p className="fs-4 fw-bold mb-1">
                        ${precio.toLocaleString("es-CL")}
                    </p>
                    
                    {/* Renderizado condicional con el operador ternario */}
                    <p className={agotado ? "text-danger" : "text-success"}>
                        {agotado ? "Sin stock" : `Stock: ${stock} unidades`}
                    </p>
                </div>

                <div className="card-footer bg-white d-flex gap-2">
                    <Link className="btn btn-sm btn-outline-dark" to={`/producto/${id}`}>
                        Ver detalle
                    </Link>
                    <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => onEliminar(id)}>
                        Eliminar
                    </button>

                    <div className="btn-group btn-group-sm ms-auto">
                        <button
                            className="btn btn-outline-secondary"
                            onClick={() => onStock(id, -1)}
                            disabled={agotado}>−</button>
                        <button
                        className="btn btn-outline-secondary"
                        onClick={() => onStock(id, 1)}>+</button>
                    </div>

                    <div className="btn-group btn-group-sm ms-auto">
                        <button
                        className="btn btn-outline-secondary"
                        onClick={() => onStock(id, -1)}
                        disabled={agotado}>−</button>
                        <button
                        className="btn btn-outline-secondary"
                        onClick={() => onStock(id, 1)}>+</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default ProductoCard;