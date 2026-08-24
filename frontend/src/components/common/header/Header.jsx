
import { NavLink } from "react-router-dom";

function Header() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">

                <NavLink className="navbar-brand" to="/">
                   Multi Vendor E-Commerce
                </NavLink>

                <div className="navbar-nav ms-auto">

                    <NavLink className="nav-link" to="/">
                        Home
                    </NavLink>
                    
                    <NavLink className="nav-link" to="/products/create">
                        Add Product
                    </NavLink>

                </div>
            </div>
        </nav>
    );
}

export default Header;