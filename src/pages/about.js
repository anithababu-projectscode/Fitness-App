import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaCheckCircle, FaDumbbell, FaHeartbeat } from "react-icons/fa";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="hero-section text-center text-light d-flex align-items-center">
        <div className="container">
          <h1 className="display-4" >About Us</h1>
          <p className="lead">Empowering you to achieve your fitness goals.</p>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center text-success mb-4">Our Mission</h2>
          <p className="text-center mb-5">
            At Fitness Pro, our mission is to provide personalized fitness plans and expert guidance to help you reach your goals. 
            Whether you're a beginner or a pro, we're here to support you every step of the way.
          </p>
          <div className="row text-center">
            <div className="col-md-4 mb-4">
              <FaDumbbell className="icon text-success mb-2" size={40} />
              <h5>Expert Trainers</h5>
              <p>Certified professionals to guide your fitness journey.</p>
            </div>
            <div className="col-md-4 mb-4">
              <FaHeartbeat className="icon text-success mb-2" size={40} />
              <h5>Personalized Plans</h5>
              <p>Customized workouts and nutrition plans for your needs.</p>
            </div>
            <div className="col-md-4 mb-4">
              <FaCheckCircle className="icon text-success mb-2" size={40} />
              <h5>Proven Results</h5>
              <p>Track your progress and achieve your goals faster.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center text-success mb-4">Meet Our Team</h2>
          <div className="row text-center">
            <div className="col-md-4 mb-4">
              <img
                src="https://via.placeholder.com/150"
                alt="Trainer 1"
                className="rounded-circle mb-2"
              />
              <h5>John Doe</h5>
              <p>Certified Personal Trainer</p>
            </div>
            <div className="col-md-4 mb-4">
              <img
                src="https://via.placeholder.com/150"
                alt="Trainer 2"
                className="rounded-circle mb-2"
              />
              <h5>Jane Smith</h5>
              <p>Nutrition Specialist</p>
            </div>
            <div className="col-md-4 mb-4">
              <img
                src="https://via.placeholder.com/150"
                alt="Trainer 3"
                className="rounded-circle mb-2"
              />
              <h5>Mike Johnson</h5>
              <p>Yoga Instructor</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center text-success mb-4">Why Choose Us?</h2>
          <div className="row text-center">
            <div className="col-md-4 mb-4">
              <FaCheckCircle className="text-success mb-2" size={30} />
              <h6>State-of-the-Art Equipment</h6>
            </div>
            <div className="col-md-4 mb-4">
              <FaCheckCircle className="text-success mb-2" size={30} />
              <h6>Flexible Membership Plans</h6>
            </div>
            <div className="col-md-4 mb-4">
              <FaCheckCircle className="text-success mb-2" size={30} />
              <h6>24/7 Support</h6>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
