import { useState } from "react";
const VACIO = { nombre: "", categoria: "", precio: "", stock: "" };
function ProductoForm({ onAgregar }) {
    const [form, setForm] = useState(VACIO);
    const [errores, setErrores] = useState([]);
    
    // Un solo manejador para los cuatro campos
    const cambiar = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };
    
    const validar = () => {
        const errs = [];
        if (form.nombre.trim() === "") errs.push("El nombre es obligatorio.");
        if (form.nombre.trim().length > 60) errs.push("El nombre no puede superar 60 caracteres.");
        if (form.categoria === "") errs.push("Selecciona una categoría.");
        
        const precio = Number(form.precio);
        if (form.precio === "" || isNaN(precio) || precio <= 0)
         errs.push("El precio debe ser un número mayor que cero.");
        
        const stock = Number(form.stock);
            if (form.stock === "" || isNaN(stock) || stock < 0 || !Number.isInteger(stock))
             errs.push("El stock debe ser un número entero igual o mayor que cero.");
        
            return errs;
    };
    
    const enviar = (e) => {
        e.preventDefault(); // evita que la página se recargue
    
    const errs = validar();
    if (errs.length > 0) {
        setErrores(errs);
        return; // early return: no continúa
    }
    
    onAgregar({
        id: Date.now(), // id único basado en la hora actual
        nombre: form.nombre.trim(),
        categoria: form.categoria,
        precio: Number(form.precio),
        stock: Number(form.stock),
    });
    
    setForm(VACIO); // limpia el formulario
    setErrores([]);
    };

    return (
        <form className="card card-body mb-4 shadow-sm" onSubmit={enviar} noValidate>
            <h5 className="mb-3">Agregar producto</h5>
            
            {errores.length > 0 && (
                <div className="alert alert-danger">
                    <ul className="mb-0">
                        {errores.map((msg, i) => <li key={i}>{msg}</li>)}
                    </ul>
                </div>
            )}

            <div className="row g-3">
                <div className="col-md-5">
                    <label className="form-label">Nombre</label>
                    <input
                        className="form-control"
                        name="nombre"
                        value={form.nombre}
                        onChange={cambiar} 
                    />
                </div>

                <div className="col-md-3">
                    <label className="form-label">Categoría</label>
                    <select
                        className="form-select"
                        name="categoria"
                        value={form.categoria}
                        onChange={cambiar}>
                        <option value="">Selecciona…</option>
                        <option>Periféricos</option>
                        <option>Monitores</option>
                        <option>Almacenamiento</option>
                    </select>
                </div>

                <div className="col-md-2">
                    <label className="form-label">Precio</label>
                    <input
                        type="number"
                        className="form-control"
                        name="precio"
                        value={form.precio}
                        onChange={cambiar} 
                    />
                </div>

                <div className="col-md-2">
                    <label className="form-label">Stock</label>
                    <input
                        type="number"
                        className="form-control"
                        name="stock"
                        value={form.stock}
                        onChange={cambiar} 
                    />
                </div>
            </div>

            <button className="btn btn-danger mt-3 align-self-start">
                Agregar al catálogo
            </button>
        </form>
    );
}

export default ProductoForm;