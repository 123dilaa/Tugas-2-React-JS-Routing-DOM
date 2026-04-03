import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <div className="nav-wrapper">
      <nav className="nav-pill">

        <NavLink to="/" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          Home
        </NavLink>

        <NavLink to="/team" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          Team
        </NavLink>

        <NavLink to="/contact" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          Contact
        </NavLink>

      </nav>
    </div>
  );
}

export default Navbar;