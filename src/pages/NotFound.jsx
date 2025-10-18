import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <section className="not-found">
            <h2>404 - PAgina no encontrada</h2>
            <p>La ruta que abriste no existe.</p>
            <Link className="btn" to="/">Volver a lA Home</Link>
        </section>
    );
}
