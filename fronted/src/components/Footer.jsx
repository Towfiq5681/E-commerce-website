import React from 'react';
import './Footer.css';

function Footer() {
  return (
    // Use a fragment <>...</> to return multiple root elements
    <>
      <section className="contact">
        <div className="contact-info">
          <div className="first-info">
            <img src="/Images/Logo.2.png" alt="Logo" />
            <p>Address</p>
            <p>9056040952</p>
            <p>Students.123@gmail.com</p>
            <div className="social-icon">
              <a href="#"><i className="bx bxl-facebook"></i></a>
              <a href="#"><i className="bx bxl-twitter"></i></a>
              <a href="#"><i className="bx bxl-instagram"></i></a>
              <a href="#"><i className="bx bxl-youtube"></i></a>
              <a href="#"><i className="bx bxl-linkedin"></i></a>
            </div>
          </div>

          <div className="second-info">
            <h4>Support</h4>
            <p>Contact Us</p>
            <p>About Page</p>
            <p>Size Guide</p>
            <p>Shopping & Return</p>
            <p>Privacy</p>
          </div>

          <div className="third-info">
            <h4>Shop</h4>
            <p>Handmade Product's shopping</p>
            <p>Women's Shopping</p>
            <p>Kid's shopping</p>
            <p>Decors</p>
            <p>Discount</p>
          </div>

          <div className="five">
            <h4>Subscribe</h4>
            <p>Receive daily updates,discounts.</p>
            <p>
              Explore more handmade crafts <br />
              Authentic handmade items.
            </p>
          </div>
        </div>
      </section>

      <div className="end-text">
        <p>Copyright @2025. All Rights Reserved. Designd By Adnan</p>
      </div>
    </>
  );
}

export default Footer;