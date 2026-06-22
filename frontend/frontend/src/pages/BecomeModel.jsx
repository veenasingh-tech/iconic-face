import Navbar from "../components/Navbar";
import "../styles/becomeModel.css";
import { useState } from "react";

const BecomeModel = () => {

  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    gender: "",
    height: "",
    city: "",
    email: "",
    phone: "",
    instagram: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.age ||
      !formData.gender ||
      !formData.city ||
      !formData.email
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {

      const response = await fetch(
        "https://iconic-face.onrender.com/apply-model",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            full_name: formData.fullName,
            age: Number(formData.age),
            gender: formData.gender,
            city: formData.city,
            email: formData.email,
            phone: formData.phone,
          }),
        }
      );

      const data = await response.json();

      console.log(data);

      setSuccess(true);

      setFormData({
        fullName: "",
        age: "",
        gender: "",
        height: "",
        city: "",
        email: "",
        phone: "",
        instagram: "",
      });

    } catch (error) {

      console.error(error);
      alert("Backend connection error");

    }
  };

  return (
    <>
      <Navbar />

      <section className="become-model">

        <h1>Become a Model</h1>

        {success && (
          <p className="success-message">
            Application submitted successfully!
          </p>
        )}

        <form
          className="model-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
          />

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="">
              Select Gender
            </option>

            <option value="Female">
              Female
            </option>

            <option value="Male">
              Male
            </option>

            <option value="Kids">
              Kids
            </option>
          </select>

          <input
            type="text"
            name="height"
            placeholder="Height"
            value={formData.height}
            onChange={handleChange}
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />

          <input
            type="text"
            name="instagram"
            placeholder="Instagram Username"
            value={formData.instagram}
            onChange={handleChange}
          />

          <input type="file" />

          <button type="submit">
            Submit Application
          </button>

        </form>

      </section>
    </>
  );
};

export default BecomeModel;