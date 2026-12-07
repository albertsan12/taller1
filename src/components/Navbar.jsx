import { NavLink } from "react-router-dom";

function Navbar() {
    // NavLink entrega isActive para marcar la opción actual
    const estilo = ({ isActive }) =>
    "nav-link" + (isActive ? " active fw-bold" : "");
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
            <div className="container">
                <NavLink className="navbar-brand fw-bold" to="/">
                    Mi<span className="text-danger">Stock</span>
                </NavLink>
                <div className="navbar-nav">
                    <NavLink className={estilo} to="/">Inicio</NavLink>
                    <NavLink className={estilo} to="/productos">Productos</NavLink>
                </div>
            </div>
        </nav>
    );
}
export default Navbar;