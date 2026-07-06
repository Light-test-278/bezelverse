import { useState } from "react";
import logo from "../assets/logo.jpg";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <nav className="navbar">
            <div className="logo">
                <img src={logo} alt="Bezelverse logo" />
                <h3>
                    <b>
                        <i>Bezelverse</i>
                    </b>
                </h3>
            </div>

            <button
                className={`hamburger ${menuOpen ? "active" : ""}`}
                onClick={toggleMenu}
                aria-label="Toggle navigation menu"
            >
                <span className="bar"></span>
                <span className="bar"></span>
                <span className="bar"></span>
            </button>

            <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
                <li>
                    <a href="#banner" onClick={closeMenu}>
                        Home
                    </a>
                </li>
                <li>
                    <a href="#home" onClick={closeMenu}>
                        Collections
                    </a>
                </li>
                <li>
                    <a href="#about" onClick={closeMenu}>
                        About
                    </a>
                </li>
                <li>
                    <a href="#services" onClick={closeMenu}>
                        Services
                    </a>
                </li>
                <li>
                    <a href="#contacts" onClick={closeMenu}>
                        Contacts
                    </a>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;