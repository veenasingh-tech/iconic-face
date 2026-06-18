import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import models from "../data/models";

import "../styles/modelProfile.css";

const ModelProfile = () => {

  const { id } = useParams();

  const model = models.find(
    (item) => item.id === Number(id)
  );

  if (!model) {
    return (
      <>
        <Navbar />
        <h1 style={{ textAlign: "center", marginTop: "50px" }}>
          Model Not Found
        </h1>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="profile-container">

        <Link to="/models" className="back-btn">
          ← Back to Models
        </Link>

        <div className="profile-header">

          <img
            src={model.image}
            alt={model.name}
            className="profile-image"
          />

          <div className="profile-details">

            <h1>{model.name}</h1>

            <h3>{model.category} Model</h3>

            <p>📍 {model.city}, India</p>

            <div className="stats">

              <div>
                <h4>Age</h4>
                <p>{model.age}</p>
              </div>

              <div>
                <h4>Height</h4>
                <p>{model.height}</p>
              </div>

              <div>
                <h4>Experience</h4>
                <p>{model.experience}</p>
              </div>

            </div>

            <Link to="/hire-talent">
              <button className="book-btn">
                Request Booking
              </button>
            </Link>

          </div>

        </div>

        <section className="about-section">

          <h2>About Model</h2>

          <p>{model.bio}</p>

        </section>

        <section className="contact-cta">

          <h2>Interested in this talent?</h2>

          <p>
            Contact our agency and book this model
            for your next campaign.
          </p>

          <Link to="/hire-talent">
            <button className="book-btn">
              Hire This Model
            </button>
          </Link>

        </section>

      </section>
    </>
  );
};

export default ModelProfile;