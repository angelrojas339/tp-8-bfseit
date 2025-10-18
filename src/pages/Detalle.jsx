import { useParams, useNavigate } from "react-router-dom";
import products from "../data/products.json";

export default function Detalle() {
    const { id } = useParams();
    const navigate = useNavigate();

    const product = products.relojes.find((p) => String(p.id) === String(id));

    if (!product) {
        return (
            <section>
                <h2>Producto no encontrado</h2>
                <p>No existe el producto con id: {id}</p>
                <button className="btn" onClick={() => navigate("/productos")}>
                    Volver al listado
                </button>
            </section>
        );
    }

    return (
        <section className="detalle">
            <h2>{product.nombre}</h2>
            <div className="detalle">
                <img src={product.imagen} alt={product.nombre} />
                <div>
                    <p><strong>ID:</strong> {product.id}</p>
                    <p><strong>Descripción:</strong> {product.descripcion}</p>
                    <p><strong>Precio:</strong> ${product.precio}</p>
                    <div className="detalle-actions">
                        <button className="btn" onClick={() => navigate(-1)}>
                            Volver
                        </button>
                        <button className="btn" onClick={() => navigate("/productos")}>
                            Ir al listado
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
