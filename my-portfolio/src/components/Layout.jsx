import { Outlet, NavLink, Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png"
import { isAuthenticated, getUsername, clearJWT } from "./auth/auth-helper";

const Header = () => {

  const navigate = useNavigate();

  const signoutClick = (event) => {
    event.preventDefault();
    clearJWT();
    navigate("/", { replace: true });
  }

  return (
    <>
      {/* -- Main Nav bar  -- */}
      <nav className="navbar navbar-expand-md navbar-dark">
        <div className="container-fluid">
          {/* -- Brand/logo -- */}
          <NavLink className="navbar-brand" to="/">
            <img src={logo} alt="logo" style={{ width: 40 }} />
          </NavLink>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#collapsibleNavbar">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="collapsibleNavbar">
            {/* !-- Links -- */}
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink className="nav-link" to="/">
                  <i className="fas fa-home"></i> Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/about">
                  <i className="fas fa-circle-info"></i> About
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/projects">
                  <i className="fas fa-project-diagram"></i> Projects
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/services">
                  <i className="fas fa-concierge-bell"></i> Services
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/references">
                  <i className="fas fa-user-tie"></i> References
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/contact">
                  <i className="fas fa-envelope"></i> Contact
                </NavLink>
              </li>

              {isAuthenticated() &&
                <li className="nav-item">
                  <NavLink className="nav-link" to="/admin">
                    <i className="fas fa-gauge"></i> Admin Dashboard
                  </NavLink>
                </li>}

              {!isAuthenticated() &&
                <>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/users/signin">
                      <i className="fa-solid fa-right-to-bracket"></i> Sign in
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/users/signup">
                      <i className="fa-solid fa-user-plus"></i> Sign up
                    </NavLink>
                  </li>
                </>}
              {isAuthenticated() &&
                <li className="nav-item">
                  <Link className="nav-link" to="/" onClick={signoutClick}>
                    <i className="fa-solid fa-right-from-bracket"></i> Sign out ({getUsername()})
                  </Link>
                </li>}
            </ul >
          </div>
        </div>
      </nav >

      <Outlet />
    </>
  )
};

export default Header;
