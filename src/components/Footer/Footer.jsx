import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Camera as Instagram,
} from "lucide-react";
import logo from "../../assets/garts-logo.webp";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <img src={logo} alt="G-Arts logo" className="footer-logo" />

            <div className="footer-brand-text">
              <span className="footer-eyebrow">M. Gokila</span>
              <h3>Fine Artist & Art Educator</h3>
              <p>
                A premium artistic space celebrating original expression,
                creative learning and meaningful visual storytelling.
              </p>
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="footer-column">
              <span className="footer-column-title">Navigation</span>

              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/artworks">Artworks</Link>
              <Link to="/art-journey">Art Journey</Link>
              <Link to="/academy">G-Art Academy</Link>
              <Link to="/contact">Contact</Link>
            </div>

            <div className="footer-column">
              <span className="footer-column-title">Contact</span>

              <a href="tel:+918608829705">
                <Phone size={16} strokeWidth={1.6} />
                <span>86088 29705</span>
              </a>

              <a href="mailto:Gokilamani70@gmail.com">
                <Mail size={16} strokeWidth={1.6} />
                <span>Gokilamani70@gmail.com</span>
              </a>

              <a
                href="https://maps.app.goo.gl/nbpUoNduWoXKELHa9?g_st=ac"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size={16} strokeWidth={1.6} />
                <span>G-Art Academy, Chennai</span>
              </a>
            </div>

            <div className="footer-column">
              <span className="footer-column-title">Connect</span>

              <a
                href="https://www.instagram.com/g_art_academy_chennai/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={16} strokeWidth={1.6} />
                <span>@g_art_academy_chennai</span>
                <ArrowUpRight size={14} strokeWidth={1.6} />
              </a>

              <a
                href="https://maps.app.goo.gl/nbpUoNduWoXKELHa9?g_st=ac"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ArrowUpRight size={14} strokeWidth={1.6} />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} M. Gokila. All rights reserved.</p>
          <span>Designed for a premium artistic experience.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;