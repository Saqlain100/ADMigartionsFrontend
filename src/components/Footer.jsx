import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer text-center">
      <p>© {new Date().getFullYear()} ImmigrationApp. All rights reserved.</p>
      <div className="socials">
        <a href="#"><i className="bi bi-facebook"></i></a>
        <a href="#"><i className="bi bi-twitter"></i></a>
        <a href="#"><i className="bi bi-linkedin"></i></a>
      </div>
    </footer>
  );
}

export default Footer;
