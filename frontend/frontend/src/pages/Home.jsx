import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import "../styles/home.css";

import hero1 from "../assets/models/hero1.jpg";
import hero2 from "../assets/models/hero2.jpg";
import girl1 from "../assets/models/girl1.jpg";

const Home = () => {
  return (
    <>
      <Navbar />

      <section className="hero">

        <div className="hero-content">

          <div className="hero-text">

            <h1>
              Discover the Next
              <span> Iconic Face </span>
            </h1>

            <p>
              Connecting emerging talent with leading
              brands across India.
            </p>

            <div className="hero-buttons">

              <Link to="/become-model">
                <button>Become a Model</button>
              </Link>

              <Link to="/hire-talent">
                <button>Hire Talent</button>
              </Link>

            </div>

          </div>

          <div className="hero-gallery">

            <img
              src={hero1}
              alt="Fashion Model"
              className="hero-img-large"
            />

            <div className="hero-side">

              <img
                src={hero2}
                alt="Portrait Model"
                className="hero-img-small"
              />

              <img
                src={girl1}
                alt="Kids Model"
                className="hero-img-small"
              />

            </div>

          </div>

        </div>

      </section>

      <section className="categories">

        <h2>Talent Categories</h2>

        <div className="category-container">

          <div className="category-card">
            <h3>Female Models</h3>
            <p>Fashion, Commercial & Editorial</p>
          </div>

          <div className="category-card">
            <h3>Male Models</h3>
            <p>Commercial, Fitness & Lifestyle</p>
          </div>

          <div className="category-card">
            <h3>Kids Models</h3>
            <p>Kids Fashion & Brand Campaigns</p>
          </div>

        </div>

      </section>

      <section className="stats-section">

        <h2>Our Impact</h2>

        <div className="stats-container">

          <div className="stat-card">
            <h3>500+</h3>
            <p>Models</p>
          </div>

          <div className="stat-card">
            <h3>120+</h3>
            <p>Brands Served</p>
          </div>

          <div className="stat-card">
            <h3>50+</h3>
            <p>Campaigns</p>
          </div>

        </div>

      </section>

      <section className="how-it-works">

        <h2>How It Works</h2>

        <div className="steps-container">

          <div className="step-card">
            <h3>01</h3>
            <h4>Apply</h4>
            <p>
              Submit your profile and photos.
            </p>
          </div>

          <div className="step-card">
            <h3>02</h3>
            <h4>Get Selected</h4>
            <p>
              Our team reviews applications.
            </p>
          </div>

          <div className="step-card">
            <h3>03</h3>
            <h4>Get Booked</h4>
            <p>
              Connect with brands and campaigns.
            </p>
          </div>

        </div>

      </section>

      <section className="why-us">

        <h2>Why Choose Us</h2>

        <div className="why-container">

          <div className="why-card">
            <h3>Verified Talent</h3>
            <p>
              Every profile is reviewed by our team.
            </p>
          </div>

          <div className="why-card">
            <h3>Trusted Brands</h3>
            <p>
              Work with established companies.
            </p>
          </div>

          <div className="why-card">
            <h3>Nationwide Reach</h3>
            <p>
              Opportunities across India.
            </p>
          </div>

        </div>

      </section>

      <section className="cta-section">

        <h2>
          Ready to Start Your Journey?
        </h2>

        <p>
          Join Iconic Face today and connect with
          opportunities.
        </p>

        <div className="hero-buttons">

          <Link to="/become-model">
            <button>Become a Model</button>
          </Link>

          <Link to="/hire-talent">
            <button>Hire Talent</button>
          </Link>

        </div>

      </section>

      <footer className="footer">

        <h2>Iconic Face</h2>

        <p>
          Connecting talent with brands across India.
        </p>

        <p>
          © 2026 Iconic Face. All Rights Reserved.
        </p>

      </footer>

    </>
  );
};

export default Home;