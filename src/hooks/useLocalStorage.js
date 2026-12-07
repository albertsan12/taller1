import { useState, useEffect } from "react";
/**
* Funciona igual que useState, pero el valor se guarda
* en Local Storage y se recupera al volver a cargar la página.
*/
export function useLocalStorage(clave, inicial, validar) {
    const [valor, setValor] = useState(() => {
        try {
            const dato = localStorage.getItem(clave);
            if (!dato) return inicial;
            const parsed = JSON.parse(dato);
            return validar ? validar(parsed) : parsed;
        } catch {
            return inicial;
        }
    });
        
    useEffect(() => {
        try {
            localStorage.setItem(clave, JSON.stringify(valor));
        } catch (e) {
            console.error("No se pudo guardar en Local Storage:", e);
        }
    }, [clave, valor]);

        return [valor, setValor];
}