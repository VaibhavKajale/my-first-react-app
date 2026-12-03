
import React from "react";
import "../CSS/About.css";

const About = () => {
  const services = [
    {
      icon: "💻",
      title: "Web Development",
      desc: "We create modern, responsive, and user-friendly websites."
    },
    {
      icon: "⚙️",
      title: "Software Solutions",
      desc: "We develop smart software to simplify business operations."
    },
    {
      icon: "📱",
      title: "Digital Solutions",
      desc: "We help businesses grow with effective digital solutions."
    },
    {
      icon: "🛠️",
      title: "Technical Support",
      desc: "We provide reliable technical support and assistance."
    }
  ];

  const values = [
    {
      icon: "⭐",
      title: "Quality",
      desc: "We always focus on delivering high-quality services."
    },
    {
      icon: "🤝",
      title: "Trust",
      desc: "We build long-lasting relationships through honesty."
    },
    {
      icon: "💡",
      title: "Innovation",
      desc: "We believe in creative ideas and continuous improvement."
    },
    {
      icon: "❤️",
      title: "Customer First",
      desc: "Customer satisfaction is our biggest priority."
    }
  ];

  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-content">
          <span className="tagline">WHO WE ARE</span>
          <h1>About Our Company</h1>
          <p>
            We believe in innovation, creativity, and technology
            to build a better future.
          </p>
          <a href="#our-story" className="hero-btn">
            Discover More
          </a>
        </div>
      </section>

      {/* Company Story */}
      <section className="story-section" id="our-story">
        <div className="story-image">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900"
            alt="Our team working together"
          />
        </div>

        <div className="story-content">
          <span className="section-tag">OUR STORY</span>
          <h2>Welcome to BrightFuture Technologies</h2>
          <p>
            At BrightFuture Technologies, we believe that technology
            has the power to transform lives and create opportunities.
            Our journey started with a simple vision of providing
            innovative and affordable digital solutions.
          </p>
          <p>
            We are a team of passionate professionals dedicated to
            delivering high-quality services and creating meaningful
            digital experiences.
          </p>
          <p>
            Our goal is to understand customer needs, provide
            effective solutions, and build long-term relationships
            based on trust and satisfaction.
          </p>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="mission-section">
        <div className="mission-card">
          <div className="mission-icon">🎯</div>
          <h2>Our Mission</h2>
          <p>
            Our mission is to provide innovative, reliable, and
            affordable technology solutions that help individuals
            and businesses achieve their goals.
          </p>
        </div>

        <div className="mission-card">
          <div className="mission-icon">🚀</div>
          <h2>Our Vision</h2>
          <p>
            Our vision is to become a trusted organization known
            for innovation, quality, customer satisfaction, and
            excellence in technology.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="services-section">
        <div className="section-heading">
          <span className="section-tag">WHAT WE DO</span>
          <h2>Our Services</h2>
          <p>We provide solutions that help you grow and succeed.</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Values */}
      <section className="values-section">
        <div className="section-heading">
          <span className="section-tag">WHAT WE BELIEVE</span>
          <h2>Our Core Values</h2>
          <p>Our values define who we are and how we work.</p>
        </div>

        <div className="values-grid">
          {values.map((value, index) => (
            <div className="value-card" key={index}>
              <span className="value-icon">{value.icon}</span>
              <h3>{value.title}</h3>
              <p>{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="choose-section">
        <div className="choose-content">
          <span className="section-tag">WHY CHOOSE US</span>
          <h2>We Make Your Ideas a Reality</h2>
          <p>
            We focus on delivering meaningful results through
            creativity, teamwork, and dedication.
          </p>

          <ul>
            <li>✓ Experienced and dedicated team</li>
            <li>✓ Customer-focused approach</li>
            <li>✓ Affordable and reliable services</li>
            <li>✓ Creative and innovative solutions</li>
            <li>✓ Commitment to quality</li>
          </ul>
        </div>

        <div className="choose-image">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
            alt="Team collaboration"
          />
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta">
        <h2>Let's Build Something Great Together!</h2>
        <p>
          Have an idea or project in mind? Let's work together
          and turn your vision into reality.
        </p>
        <a href="/contact" className="cta-btn">
          Contact Us
        </a>
      </section>

    </div>
  );
};

export default About;
