import { NavLink } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="nav">
            <div className="brand">Tienda de relojes - TP8</div>
            <ul>
                <li>
                    <NavLink
                        to="/"
                        className={({ isActive }) => (isActive ? "active" : undefined)}
                        end
                    >
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/productos"
                        className={({ isActive }) => (isActive ? "active" : undefined)}
                    >
                        Productos
                    </NavLink>
                </li>
            </ul>
        </nav>
    );
}