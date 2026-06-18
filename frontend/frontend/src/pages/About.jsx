import Navbar from "../components/Navbar";
import "../styles/about.css";

const About = () => {
  return (
    <>
      <Navbar />

      <section className="about-page">

        <div className="about-hero">
          <h1>About Iconic Face</h1>

          <p>
            Connecting aspiring talent with leading
            brands, agencies and opportunities across India.
          </p>
        </div>

        <div className="about-section">

          <h2>Who We Are</h2>

          <p>
            Iconic Face is a talent and modeling platform
            dedicated to discovering, nurturing and
            promoting emerging models. We help connect
            talented individuals with brands, photographers,
            agencies and commercial opportunities.
          </p>

        </div>

        <div className="about-section">

          <h2>Our Mission</h2>

          <p>
            Our mission is to create opportunities for
            aspiring talent while helping brands find
            the perfect faces for their campaigns.
          </p>

        </div>

        <div className="about-section">

          <h2>Our Vision</h2>

          <p>
            To become one of India's most trusted talent
            networks connecting creativity, brands and
            emerging talent.
          </p>

        </div>

      </section>
    </>
  );
};

export default About;