import { Link } from "react-router-dom";
function NoEncontrada() {
    return (
        <div className="container text-center py-5">
            <h1 className="display-1 fw-bold text-danger">404</h1>
            <p className="fs-5">La página que buscas no existe.</p>
            <Link className="btn btn-danger" to="/">Volver al inicio</Link>
        </div>
    );
}

export default NoEncontrada;