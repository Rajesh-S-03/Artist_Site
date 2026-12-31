import { useEffect } from "react";

import A1 from "./A1";

import "./About.css";

const About = () => {
  useEffect(() => {
    const previousTitle = document.title;

    document.title = "About Us | G-Art Academy";

    window.scrollTo(0, 0);

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="about-page">

      {/* A1 — Hero Section */}

      <A1 />

      {/* Temporary A2 scroll destination */}

      <div id="about-story" />

      {/* A2 — Our Story */}
      {/* A3 — Meet Our Founder */}
      {/* A4 — Vision, Mission & Values */}
      {/* A5 — Artistic Expertise */}
      {/* A6 — Art Education Approach */}
      {/* A7 — Life at G-Art Academy */}
      {/* A8 — Admission CTA */}

    </div>
  );
};

export default About;