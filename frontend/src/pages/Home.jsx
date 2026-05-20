import { Link } from 'react-router-dom';
import '../styles/Home.css';
import cup1 from '../assets/capp.jpg';
import cup2 from '../assets/americano.jpg';
import cup3 from '../assets/latte.jpg';

function Home() {
  return (
    <div>

      {/* Background Section */}
      <section className="background-section">
        <div className="back-overlay"></div>
        <div className="back-content">
          <h1>Meaning of perfect Coffee</h1>
          <p>Experince a real coffee taste like never before.</p>
          <Link to="/products" className="hero-btn">Explore Our Menu</Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="text-center">Why Choose Noir Coffee?</h2>
          <div className="row g-4">

            <div className="col-md-4">
              <div className="feature-card">
                <h5>Premium Beans</h5>
                <p>We source only the finest beans from around the world, roasted to perfection.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-card">
                <h5>Expert Baristas</h5>
                <p>Our baristas prepare every drink with passion and love.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="feature-card">
                <h5>Freshness</h5>
                <p>Our beans are roasted fresh daily to ensure the best flavor and aroma.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Menu Preview Section */}
      <section className="our-menu">
        <div className="container">
          <h2 className="text-center">Our Signature Coffees</h2>
          <div className="row g-4">

            <div className="col-md-4">
              <div className="menu-card">
                <img src={cup1} alt="Cappuccino" />
                <div className="menu-body">
                  <h5>Classic Cappuccino</h5>
                  <p>Rich coffee with velvety steamed milk.</p>
                  <span>EGP 100</span>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="menu-card">
                <img src={cup2} alt="ice americano" />
                <div className="menu-body">
                  <h5>Noir Ice American</h5>
                  <p>Special shot of espresso with our signature coffee.</p>
                  <span>EGP 85</span>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="menu-card">
                <img src={cup3} alt="Ice Latte" />
                <div className="menu-body">
                  <h5>Noir Ice Latte</h5>
                  <p>Smooth and creamy, perfect for a refreshing treat.</p>
                  <span>EGP 100</span>
                </div>
              </div>
            </div>

          </div>

          <div className="text-center">
            <Link to="/products" className="view-menu-btn">View Full Menu</Link>
          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;