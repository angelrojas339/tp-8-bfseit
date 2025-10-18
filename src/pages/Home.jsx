import { useNavigate } from "react-router-dom";

export default function Home() {
    const navigate = useNavigate();

    const irAProductos = () => {
        navigate("/productos");
    };

    return (
        <section className="home">
            <h1>Bienvenido/a a la Tienda de Relojes</h1>
            <p>
                Esta es una tienda de relojes online que ofrece una amplia
                variedad de relojes de alta calidad para todos los gustos y
                necesidades.
            </p>
            <button className="btn" onClick={irAProductos}>
                Ver productos
            </button>
        </section>
    );
}
