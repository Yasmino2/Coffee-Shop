import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="coffee-footer">
      <div className="container">
        <div className="row">

          {/* Brand */}
          <div className="col-md-4 footer-brand">
            <h5 style={{fontFamily: "'Playfair Display', serif"}}>NOIR COFFEE</h5>
            <p>Start off your day with our loveable noir coffee!</p>
          </div>

          {/* Links */}
          <div className="col-md-4 footer-links">
            <h6>Useful Links</h6>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/products">Products</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/signup">Sign Up</a></li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="col-md-4 footer-contact">
            <h6>Contact Us</h6>
            <p> Location: Alexandria, Egypt</p>
            <p> Phone: +20 100 452 9726</p>
            <p> Email: info@noircoffee.com</p>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <p>© 2026 NOIR COFFEE. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;