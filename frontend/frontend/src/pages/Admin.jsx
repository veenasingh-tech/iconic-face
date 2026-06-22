import Navbar from "../components/Navbar";
import "../styles/admin.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Admin = () => {

  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [hireRequests, setHireRequests] = useState([]);
  const [messages, setMessages] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    navigate("/admin-login");
  };

  const deleteApplication = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    await fetch(
      `https://iconic-face.onrender.com/application/${id}`,
      {
        method: "DELETE",
      }
    );

    setApplications(
      applications.filter(
        (app) => app.id !== id
      )
    );
  };

  const deleteHireRequest = async (id) => {

    const confirmDelete = window.confirm(
      "Delete this hire request?"
    );

    if (!confirmDelete) return;

    await fetch(
      `http://127.0.0.1:8000/hire-request/${id}`,
      {
        method: "DELETE",
      }
    );

    setHireRequests(
      hireRequests.filter(
        (request) => request.id !== id
      )
    );
  };

  const deleteMessage = async (id) => {

    const confirmDelete = window.confirm(
      "Delete this message?"
    );

    if (!confirmDelete) return;

    await fetch(
      `http://127.0.0.1:8000/message/${id}`,
      {
        method: "DELETE",
      }
    );

    setMessages(
      messages.filter(
        (message) => message.id !== id
      )
    );
  };

  useEffect(() => {

    fetch("http://127.0.0.1:8000/applications")
      .then((res) => res.json())
      .then((data) => setApplications(data));

    fetch("http://127.0.0.1:8000/hire-requests")
      .then((res) => res.json())
      .then((data) => setHireRequests(data));

    fetch("http://127.0.0.1:8000/messages")
      .then((res) => res.json())
      .then((data) => setMessages(data));

  }, []);

  const filteredApplications = applications.filter(
    (app) =>
      app.full_name
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <section className="admin-page">

        <div className="admin-header">

          <h1>Admin Dashboard</h1>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

        <div className="admin-cards">

          <div className="admin-card">
            <h2>Model Applications</h2>
            <p>{applications.length}</p>
          </div>

          <div className="admin-card">
            <h2>Hire Requests</h2>
            <p>{hireRequests.length}</p>
          </div>

          <div className="admin-card">
            <h2>Messages</h2>
            <p>{messages.length}</p>
          </div>

        </div>

        <input
          type="text"
          placeholder="Search model by name..."
          className="search-input"
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
        />

        <h2 className="section-title">
          Model Applications
        </h2>

        <div className="admin-list">

          {filteredApplications.map((app) => (
            <div key={app.id} className="record-card">

              <h3>{app.full_name}</h3>

              <p>Age: {app.age}</p>
              <p>Gender: {app.gender}</p>
              <p>City: {app.city}</p>
              <p>Email: {app.email}</p>
              <p>Phone: {app.phone}</p>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteApplication(app.id)
                }
              >
                Delete
              </button>

            </div>
          ))}

        </div>

        <h2 className="section-title">
          Hire Requests
        </h2>

        <div className="admin-list">

          {hireRequests.map((request) => (
            <div
              key={request.id}
              className="record-card"
            >

              <h3>{request.company_name}</h3>

              <p>
                Contact: {request.contact_person}
              </p>

              <p>Email: {request.email}</p>

              <p>Phone: {request.phone}</p>

              <p>
                Shoot Type: {request.shoot_type}
              </p>

              <p>
                Budget: {request.budget}
              </p>

              <p>
                {request.project_details}
              </p>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteHireRequest(request.id)
                }
              >
                Delete
              </button>

            </div>
          ))}

        </div>

        <h2 className="section-title">
          Contact Messages
        </h2>

        <div className="admin-list">

          {messages.map((message) => (
            <div
              key={message.id}
              className="record-card"
            >

              <h3>{message.name}</h3>

              <p>Email: {message.email}</p>

              <p>{message.message}</p>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteMessage(message.id)
                }
              >
                Delete
              </button>

            </div>
          ))}

        </div>

      </section>
    </>
  );
};

export default Admin;