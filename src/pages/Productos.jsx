import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import products from "../data/products.json";

export default function Productos() {

    const [viewMode, setViewMode] = useState(() => {
        return localStorage.getItem("viewMode") || "cards";
    });

    useEffect(() => {
        localStorage.setItem("viewMode", viewMode);
    }, [viewMode]);

    const relojes = useMemo(() => products?.relojes ?? [], []);

    return (
        <section className="productos">
            <header className="productos-header">
                <h2>Listado de productos</h2>
                <div className="view-toggle" role="group" aria-label="Cambiar vista">
                    <button
                        type="button"
                        className="btn btn-toggle"
                        aria-pressed={viewMode === "cards"}
                        onClick={() => setViewMode("cards")}
                        title="Vista tarjetas"
                    >
                        Vista Tarjetas
                    </button>
                    <button
                        type="button"
                        className="btn btn-toggle"
                        aria-pressed={viewMode === "list"}
                        onClick={() => setViewMode("list")}
                        title="Vista listado"
                    >
                        Vista Listado
                    </button>
                </div>
            </header>

            {viewMode === "cards" ? (
                <div className="grid">
                    {relojes.map((p) => (
                        <article key={p.id} className="card">
                            <img src={p.imagen} alt={p.nombre} />
                            <h3>{p.nombre}</h3>
                            <p>{p.descripcion}</p>
                            <div className="card-actions">
                                <Link className="btn" to={`/detalle/${p.id}`}>
                                    Ver detalle
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <ul className="product-list">
                    {relojes.map((p) => (
                        <li key={p.id} className="product-row">
                            <img src={p.imagen} alt={p.nombre} className="thumb" loading="lazy" />
                            <div className="info">
                                <h4>{p.nombre}</h4>
                                <p className="desc">{p.descripcion}</p>
                            </div>
                            <div className="actions">
                                <Link className="btn" to={`/detalle/${p.id}`}>
                                    <span className="label-desktop">Ver detalle</span>
                                    <span className="label-mobile">Ver</span>
                                </Link>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
