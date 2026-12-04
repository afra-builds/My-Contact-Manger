import { NavLink } from "react-router-dom";
import './Navbar.css'
function Navbar() {
    return(
        <nav className="navbar">
            <div className="logo">
                <h2>Contact<span>Hub.</span></h2>
            </div>
            <ul>
                <li><NavLink to="/">Home</NavLink></li>
                <li><NavLink to="/contacts">Contacts</NavLink></li>
                <li><NavLink to="/AddContact">Add Contact</NavLink></li>
            </ul>
        </nav>
    )
}

export default Navbar