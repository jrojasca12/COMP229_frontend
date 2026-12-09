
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
            </div>
        </nav>
    );
}

export default Navbar;
