import Navbar from "../components/Navbar";
import "../styles/hireTalent.css";
import { useState } from "react";

const HireTalent = () => {

  const [formData, setFormData] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    shootType: "",
    budget: "",
    projectDetails: "",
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
      !formData.companyName ||
      !formData.contactPerson ||
      !formData.email ||
      !formData.shootType
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {

      const response = await fetch(
        "https://iconic-face.onrender.com/hire-talent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            company_name: formData.companyName,
            contact_person: formData.contactPerson,
            email: formData.email,
            phone: formData.phone,
            shoot_type: formData.shootType,
            budget: formData.budget,
            project_details: formData.projectDetails,
          }),
        }
      );

      const data = await response.json();

      console.log(data);

      setSuccess(true);

      setFormData({
        companyName: "",
        contactPerson: "",
        email: "",
        phone: "",
        shootType: "",
        budget: "",
        projectDetails: "",
      });

    } catch (error) {

      console.error(error);
      alert("Backend connection error");

    }
  };

  return (
    <>
      <Navbar />

      <section className="hire-talent">

        <h1>Hire Talent</h1>

        {success && (
          <p className="success-message">
            Request submitted successfully!
          </p>
        )}

        <form
          className="hire-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="companyName"
            placeholder="Company Name"
            value={formData.companyName}
            onChange={handleChange}
          />

          <input
            type="text"
            name="contactPerson"
            placeholder="Contact Person"
            value={formData.contactPerson}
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

          <select
            name="shootType"
            value={formData.shootType}
            onChange={handleChange}
          >
            <option value="">
              Select Shoot Type
            </option>

            <option value="Fashion Shoot">
              Fashion Shoot
            </option>

            <option value="Commercial Shoot">
              Commercial Shoot
            </option>

            <option value="Brand Campaign">
              Brand Campaign
            </option>

            <option value="E-commerce Shoot">
              E-commerce Shoot
            </option>
          </select>

          <input
            type="text"
            name="budget"
            placeholder="Budget"
            value={formData.budget}
            onChange={handleChange}
          />

          <textarea
            rows="5"
            name="projectDetails"
            placeholder="Project Details"
            value={formData.projectDetails}
            onChange={handleChange}
          />

          <button type="submit">
            Submit Request
          </button>

        </form>

      </section>
    </>
  );
};

export default HireTalent;