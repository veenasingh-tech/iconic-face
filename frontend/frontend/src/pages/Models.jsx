import { useState } from "react";
import Navbar from "../components/Navbar";
import ModelCard from "../components/ModelCard";
import models from "../data/models";

import "../styles/models.css";

const Models = () => {

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredModels =
    selectedCategory === "All"
      ? models
      : models.filter(
          (model) =>
            model.category === selectedCategory
        );

  return (
    <>
      <Navbar />

      <section className="models-page">

        <h1>Our Talent</h1>

        <p className="models-subtitle">
          Discover professional talent across India
        </p>

        <div className="filters">

          <button
            className={
              selectedCategory === "All"
                ? "active-filter"
                : ""
            }
            onClick={() =>
              setSelectedCategory("All")
            }
          >
            All
          </button>

          <button
            className={
              selectedCategory === "Female"
                ? "active-filter"
                : ""
            }
            onClick={() =>
              setSelectedCategory("Female")
            }
          >
            Female
          </button>

          <button
            className={
              selectedCategory === "Male"
                ? "active-filter"
                : ""
            }
            onClick={() =>
              setSelectedCategory("Male")
            }
          >
            Male
          </button>

          <button
            className={
              selectedCategory === "Kids"
                ? "active-filter"
                : ""
            }
            onClick={() =>
              setSelectedCategory("Kids")
            }
          >
            Kids
          </button>

        </div>

        {filteredModels.length === 0 ? (
          <p className="no-models">
            No models found.
          </p>
        ) : (
          <div className="models-grid">

            {filteredModels.map((model) => (
              <ModelCard
                key={model.id}
                id={model.id}
                name={model.name}
                age={model.age}
                city={model.city}
                category={model.category}
                image={model.image}
              />
            ))}

          </div>
        )}

      </section>
    </>
  );
};

export default Models;