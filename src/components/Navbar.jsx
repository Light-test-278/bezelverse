import logo from "../assets/logo.jpg"

function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">
                <img src={logo}/>
                <h3>
                    <b>
                        <i>Bezelverse</i>
                    </b>
                </h3>
            </div>

            <ul>
                <li>
                    <a href="#banner">Home</a>
                </li>
                <li>
                    <a href="#home">Collections</a>
                </li>
                <li>
                    <a href="#about">About</a>
                </li>
                <li>
                    <a href="#services">Services</a>
                </li>
                <li>
                    <a href="#contacts">Contacts</a>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;