import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">

        {/* Brand */}
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="footer__logo-icon">CP</span>
            Course Pro
          </div>
          <p className="footer__tagline">
            Empowering students with world‑class academic courses. Learn at your
            own pace, from anywhere.
          </p>
          <p className="footer__contact-email">
            <a href="mailto:hello@coursepro.com">hello@coursepro.com</a>
          </p>
        </div>

        {/* Quick links */}
        <div className="footer__col">
          <h4 className="footer__col-title">Explore</h4>
          <ul className="footer__col-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/courses">Courses</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div className="footer__col">
          <h4 className="footer__col-title">Categories</h4>
          <ul className="footer__col-links">
            <li><Link to="/courses">Mathematics</Link></li>
            <li><Link to="/courses">Science</Link></li>
            <li><Link to="/courses">English</Link></li>
            <li><Link to="/courses">Technology</Link></li>
          </ul>
        </div>

        {/* Account */}
        <div className="footer__col">
          <h4 className="footer__col-title">Account</h4>
          <ul className="footer__col-links">
            <li><Link to="/login">Log In</Link></li>
            <li><Link to="/login">Create Account</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {new Date().getFullYear()} Course Pro. All rights reserved.</p>
          <p className="footer__bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <span>·</span>
            <a href="#terms">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
