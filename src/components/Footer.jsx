function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h3 className="footer-brand">Bezelverse</h3>
          <p className="footer-tagline">
            Timeless elegance, crafted since 1986.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#banner">Home</a></li>
            <li><a href="#home">Collections</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul className="footer-contact">
            <li>📍 123 Horology Ave, Geneva</li>
            <li>📞 +41 22 123 4567</li>
            <li>✉️ info@bezelverse.com</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Follow Us</h4>
          <div className="footer-social">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Twitter">TW</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Bezelverse. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;