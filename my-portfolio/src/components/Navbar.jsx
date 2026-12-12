
import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <NavLink to="/" className="logo">
                <span className="logo-icon">ME</span>
                <span className="logo-text">My Portfolio</span>
            </NavLink>

            <div className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About Me</NavLink>
                <NavLink to="/projects">Projects</NavLink>
                <NavLink to="/services">Services</NavLink>
                <NavLink to="/references">References</NavLink>
                <NavLink to="/contact">Contact</NavLink>
                <NavLink to="/dashboard">Dashboard</NavLink>
                {/* <li className="nav-item dropdown">
                <Link className='nav-link dropdown-toggle' to="#" role="button" data-bs-toggle="dropdown">
                  <i className="fa-solid fa-barcode"></i> Project
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <NavLink className="dropdown-item" to="/projects/list">
                      <i className="fa-regular fa-rectangle-list"></i> Project List
                    </NavLink>
                  </li>
                  <li>
                    <NavLink className="dropdown-item" to="/projects/add">
                      <i className="fa-solid fa-square-plus"></i> Add a new Item
                    </NavLink>
                  </li>
                </ul>
              </li > */}
            </div>
        </nav>
    );
}

export default Navbar;
