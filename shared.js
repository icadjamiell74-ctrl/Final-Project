document.addEventListener('DOMContentLoaded', () => {
  const headerContainer = document.getElementById('site-header');
  const footerContainer = document.getElementById('site-footer');

  const headerHtml = `
    <header class="site-header page-bg-image">
      <div class="top-bar container">
        <div class="brand">
          <span class="brand-icon" aria-hidden="true">&#9992;</span>    
        </div>

        <nav class="main-nav" aria-label="Primary navigation">
          <ul>
            <li><a href="homepage.html">Home</a></li>
            <li><a href="destinations.html">Destinations</a></li>
            <li><a href="reviews.html">Reviews</a></li>
            <li><a href="faq.html">FAQ</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </nav>

        <div class="header-actions">
          <a class="text-link" href="contact.html">Sign In</a>
          <a class="primary-btn" href="contact.html">Join Us Now</a>
        </div>
      </div>

      <div class="hero">
        <div class="hero-copy container">
          <div class="hero-pill">
            <span>Explore the World Like Never Before</span>
            <a href="destinations.html">Discover More</a>
          </div>
          <h1>Welcome to Your Next Adventure!</h1>
          <p class="hero-text">Find breathtaking places and unforgettable experiences at your fingertips.</p>
          <div class="hero-buttons">
            <a class="secondary-btn" href="destinations.html">Learn More</a>
            <a class="primary-btn" href="contact.html">Start Your Journey</a>
          </div>
        </div>
      </div>
    </header>
  `;

  const footerHtml = `
    <footer class="site-footer page-bg-image">
      <div class="container footer-grid">
        <div>
          <p class="footer-title">Key Features</p>
          <ul>
            <li>Curated Travel Experiences</li>
            <li>Expert Travel Guides</li>
            <li>24/7 Customer Support</li>
            <li>Exclusive Deals & Discounts</li>
            <li>User-Friendly Booking</li>
          </ul>
        </div>
        <div>
          <p class="footer-title">Popular Packages</p>
          <ul>
            <li>Adventure Tours</li>
            <li>Cultural Getaways</li>
            <li>Romantic Escapes</li>
            <li>Family-Friendly Trips</li>
            <li>Luxury Retreats</li>
          </ul>
        </div>
        <div>
          <p class="footer-title">About Us</p>
          <ul>
            <li>Passionate Travelers</li>
            <li>Global Reach</li>
            <li>Tailored Itineraries</li>
            <li>Customer-Centric Approach</li>
            <li>Sustainable Practices</li>
          </ul>
        </div>
        <div>
          <p class="footer-title">Follow Us</p>
          <ul>
            <li>Facebook</li>
            <li>Instagram</li>
            <li>Twitter</li>
            <li>LinkedIn</li>
            <li>YouTube</li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom container">
        <div class="footer-brand">
          <span class="brand-icon">&#9992;</span>
          <span>Wanderlust Adventures Inc.</span>
        </div>
        <p>&copy; 2023 Wanderlust Adventures Inc. All rights reserved.</p>
      </div>
    </footer>
  `;

  if (headerContainer) {
    headerContainer.innerHTML = headerHtml;
  }

  if (footerContainer) {
    footerContainer.innerHTML = footerHtml;
  }
});
