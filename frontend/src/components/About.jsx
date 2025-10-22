import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineArrowRight } from "react-icons/hi";

const About = () => {
  return (
    <>
      <section className="about" id="about">
        <div className="container">
          <div className="banner">
            <div className="top">
              <h1 className="heading">ABOUT US</h1>
              <p>The only thing we're serious about is food.</p>
            </div>
            <p className="mid">
            Our platform allows customers to book tables online, view available slots, and receive instant confirmation without waiting in long queues or making phone calls.
We aim to bridge the gap between restaurants and diners by providing a smart and automated booking experience.
Restaurants can easily manage their reservations, table availability, and customer details through an intuitive dashboard — helping them reduce manual errors and improve service efficiency.
Whether it’s a family dinner, a date night, or a corporate meeting — DineEase ensures your seat is always ready when you arrive.
            </p>
            <Link to={"/"}>
              Explore Menu{" "}
              <span>
                <HiOutlineArrowRight />
              </span>
            </Link>
          </div>
          <div className="banner">
            <img src="about.png" alt="about" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
