import { Link } from "react-router-dom";

const ModelCard = ({
  id,
  name,
  age,
  city,
  category,
  image,
}) => {
  return (
    <div className="model-card">

      <img
        src={image}
        alt={name}
        className="model-image"
      />

      <div className="model-info">
        <h3>{name}</h3>

        <p>Age: {age}</p>
        <p>City: {city}</p>
        <p>Category: {category}</p>

        <Link to={`/model/${id}`}>
          <button>View Profile</button>
        </Link>
      </div>

    </div>
  );
};

export default ModelCard;