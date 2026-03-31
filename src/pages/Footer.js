import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaFacebook, FaInstagram, FaTwitter, FaPhone, FaEnvelope } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer bg-dark text-light py-4 mt-5" >
      <div className="container">
        <div className="row text-center text-md-start">
          {/* Logo and About Section */}
          <div className="col-md-4 mb-4">
            <h5 className="text-uppercase mb-3">Fitness Pro</h5>
            <p>Transform your body with personalized fitness plans and expert guidance.</p>
          </div>

          {/* Quick Links Section */}
          <div className="col-md-4 mb-4">
            <h5 className="text-uppercase mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#services" className="text-light text-decoration-none">Services</a></li>
              <li><a href="#testimonials" className="text-light text-decoration-none">Testimonials</a></li>
              <li><a href="#contact" className="text-light text-decoration-none">Contact</a></li>
              <li><a href="#about" className="text-light text-decoration-none">About Us</a></li>
            </ul>
          </div>

          {/* Contact Info and Social Media */}
          <div className="col-md-4 mb-4">
            <h5 className="text-uppercase mb-3">Contact Us</h5>
            <p><FaPhone /> +1 234 567 890</p>
            <p><FaEnvelope /> info@fitnesspro.com</p>
            <div>
              <a href="#" className="text-light me-3"><FaFacebook /></a>
              <a href="#" className="text-light me-3"><FaInstagram /></a>
              <a href="#" className="text-light me-3"><FaTwitter /></a>
            </div>
          </div>
        </div>

        <div className="text-center mt-4">
          <p className="mb-0">&copy; {new Date().getFullYear()} Fitness Pro. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
