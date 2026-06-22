import Navbar from "../components/Navbar";
import "../styles/contact.css";
import { useState } from "react";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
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
      !formData.name ||
      !formData.email ||
      !formData.message
    ) {
      alert("Please fill all fields");
      return;
    }

    try {

      const response = await fetch(
        "https://iconic-face.onrender.com/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
          }),
        }
      );

      const data = await response.json();

      console.log(data);

      setSuccess(true);

      setFormData({
        name: "",
        email: "",
        message: "",
      });

    } catch (error) {

      console.error(error);
      alert("Backend connection error");

    }
  };

  return (
    <>
      <Navbar />

      <section className="contact">

        <h1>Contact Us</h1>

        <div className="contact-info">
          <p><strong>Email:</strong> iconicface</p>
          <p><strong>Phone:</strong> +91 XXXXX XXXXX</p>
          <p><strong>Instagram:</strong> _iconicface</p>
        </div>

        {success && (
          <p className="success-message">
            Message sent successfully!
          </p>
        )}

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
          />

          <textarea
            rows="5"
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
          ></textarea>

          <button type="submit">
            Send Message
          </button>

        </form>

      </section>
    </>
  );
};

export default Contact;