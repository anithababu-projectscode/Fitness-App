import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";
import { FaDumbbell, FaRunning, FaHeart } from "react-icons/fa";

const Home = () => {
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  // Fetch services and testimonials from JSON server
  useEffect(() => {
    const fetchData = async () => {
      try {
        const servicesRes = await fetch("http://localhost:8000/services");
        const testimonialsRes = await fetch("http://localhost:8000/testimonials");
        const servicesData = await servicesRes.json();
        const testimonialsData = await testimonialsRes.json();
        setServices(servicesData);
        setTestimonials(testimonialsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Handle contact form input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setContact((prevContact) => ({ ...prevContact, [name]: value }));
  };

  // Handle contact form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const response = await fetch("http://localhost:8000/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
      });
      if (response.ok) {
        setContact({ name: "", email: "", message: "" });
        setStatus("Message sent successfully!");
      } else {
        setStatus("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
      setStatus("An error occurred. Please try again later.");
    }
  };

  if (loading) {
    return <div className="text-center py-5">Loading...</div>;
  }

  return (
    <div className="container py-5">
      {/* Hero Section */}
      <section className="text-center mb-5">
        <h1 className="display-4 text-success mb-3">Transform Your Body</h1>
        <p className="lead mb-4">Join us to achieve your fitness goals with personalized plans.</p>
        <a href="#services" className="btn btn-success btn-lg">Get Started</a>
      </section>

      {/* Services Section */}
      <section id="services" className="mb-5">
        <h2 className="text-center text-success mb-4">Our Services</h2>
        <div className="row">
          {services.map((service) => (
            <div className="col-md-4 mb-4" key={service.id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <div className="service-icon text-success mb-3">
                    {service.id === 1 ? <FaDumbbell /> : service.id === 2 ? <FaRunning /> : <FaHeart />}
                  </div>
                  <h5 className="card-title mb-2">{service.title}</h5>
                  <p className="card-text text-muted">{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
  {/* Testimonials Section */}
  <section className="mb-5">
      <h2 className="text-center text-success mb-4">What Our Clients Say</h2>
      <div className="row">
        {testimonials.map((testimonial) => (
          <div className="col-md-6 mb-4" key={testimonial.id}>
            <div className="card shadow-sm">
              <div className="card-body">
                <p className="card-text">"{testimonial.feedback}"</p>
                <h6 className="text-end text-success">- {testimonial.name}</h6>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
      {/* Contact Form Section */}
      <section className="mb-5">
        <h2 className="text-center text-success mb-4">Contact Us</h2>
        <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: "600px" }}>
          <div className="mb-3">
            <input
              type="text"
              name="name"
              value={contact.name}
              onChange={handleChange}
              className="form-control"
              placeholder="Your Name"
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="email"
              name="email"
              value={contact.email}
              onChange={handleChange}
              className="form-control"
              placeholder="Your Email"
              required
            />
          </div>
          <div className="mb-3">
            <textarea
              name="message"
              value={contact.message}
              onChange={handleChange}
              className="form-control"
              rows="4"
              placeholder="Your Message"
              required
            ></textarea>
          </div>
          <button type="submit" className="btn btn-success w-100">Send Message</button>
        </form>
        {status && <div className="text-center text-success mt-3">{status}</div>}
      </section>
    </div>
  );
};

export default Home;


