import React from 'react';
import './AboutPage.css'; 

function AboutPage() {
  return (
    <div className="about">
    <div className="about-container">
      <h1>About Green Bin</h1>
      <p>
        Green Bin Garbage Management helps keep our neighborhoods clean and green.
We collect waste in an eco-friendly way and make sure as much as possible is reused or recycled.
      </p>

      <div className="about-section">
        <h2>Our Mission</h2>
        <p>
          To promote sustainability by providing efficient garbage collection 
          and encouraging recycling practices in our communities.
        </p>
      </div>

      <div className="about-section">
        <h2>What We Do</h2>
        <ul>
          <li>Door-to-door garbage pickup</li>
          <li>Recycling of plastic, paper, glass, Sanitary,chemicals,Electronic,Metal(Samantins) and etc.</li>
        </ul>
      </div>
<div className="contact-card">
  <h2> Contact Us
    <p>If you have questions, suggestions, or need help — we’re here for you! 
    Contact our Manager</p>
  </h2>
  <img src="contact.png" alt="contact.png" />
  <div className="contact-details">
    <p><strong> Address:</strong> Welimada,Boralanda</p>
    <p><strong> Phone:</strong> 075-235-1805</p>
    <p><strong> Email:</strong> garbagemanagement@gmail.com</p>
  </div>

  <div className="social-links">
    <a href="#">🌐 Facebook</a>
    <a href="#">🐦 Twitter</a>
    <a href="#">📸 Instagram</a>
  </div>
</div>

    </div>
    </div>
  );
}

export default AboutPage;
