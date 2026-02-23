import React, { useState, useEffect, useRef } from 'react';
import './App.css';

const restaurantInfo = {
  name: 'Trogon Restaurant',
  tagline: 'Best Pizza in Town',
  location: '4th Floor, Trogon Business Hub, Panchot Circle, Radhanpur Road, Mehsana Locality, Mehsana, Gujarat, India',
  phone: '+91 87802 19431',
  diningRating: '3.5',
  deliveryRating: '3.8'
};

const menuItems = {
  startes: [
    { id: 1, name: 'Asian Green Soup', price: '₹120', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop' },
    { id: 2, name: 'Basil Tomato Bisque', price: '₹110', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop' },
    { id: 3, name: 'Bruschetta', price: '₹150', image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&h=300&fit=crop' },
    { id: 4, name: 'Chilli Paneer', price: '₹180', image: 'https://images.unsplash.com/photo-1529059997568-3d847b1154f0?w=400&h=300&fit=crop' },
    { id: 5, name: 'Garlic Bread', price: '₹99', image: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=400&h=300&fit=crop' },
    { id: 6, name: 'Honey Chilli Potatoes', price: '₹160', image: 'https://images.unsplash.com/photo-1604152135912-04a022e23696?w=400&h=300&fit=crop' },
  ],
  pizza: [
    { id: 7, name: 'Cheesy Bites Pizza', price: '₹349', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop' },
    { id: 8, name: 'Firecracker Pizza', price: '₹399', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop' },
    { id: 9, name: 'Five Cheese Pizza', price: '₹429', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop' },
    { id: 10, name: 'Tandoori Paneer Pizza', price: '₹329', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop' },
    { id: 11, name: 'Margherita Pizza', price: '₹249', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop' },
    { id: 12, name: 'Pepperoni Pizza', price: '₹379', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop' },
  ],
  indian: [
    { id: 13, name: 'Adraki Dhaniya Paneer', price: '₹220', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop' },
    { id: 14, name: 'Butter Kulcha', price: '₹40', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop' },
    { id: 15, name: 'Palak Paneer', price: '₹200', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop' },
    { id: 16, name: 'Dum Shahi Biryani', price: '₹280', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop' },
  ],
  shakes: [
    { id: 17, name: 'Oreo Shake', price: '₹149', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop' },
    { id: 18, name: 'Nutella Shake', price: '₹179', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop' },
    { id: 19, name: 'Chocolate Shake', price: '₹129', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop' },
    { id: 20, name: 'Vanilla Shake', price: '₹119', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop' },
  ],
  desserts: [
    { id: 21, name: 'Choco Mud Pot', price: '₹149', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop' },
    { id: 22, name: 'Gulab Jamun', price: '₹80', image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=400&h=300&fit=crop' },
    { id: 23, name: 'Brownie', price: '₹120', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop' },
    { id: 24, name: 'Ice Cream', price: '₹99', image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=300&fit=crop' },
  ]
};

function useOnScreen(ref, threshold = 0.1) {
  const [isIntersecting, setIntersecting] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIntersecting(entry.isIntersecting),
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return isIntersecting;
}

function FadeIn({ children, delay = 0 }) {
  const ref = useRef();
  const isVisible = useOnScreen(ref, 0.1);
  return (
    <div ref={ref} className={`fade-in ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function SlideIn({ children, direction = 'left', delay = 0 }) {
  const ref = useRef();
  const isVisible = useOnScreen(ref, 0.15);
  return (
    <div ref={ref} className={`slide-in-${direction} ${isVisible ? 'visible' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Navbar({ theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo">
          <span className="logo-icon">🍕</span>
          Trogon
        </div>
        <div className={`menu-toggle ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={() => setIsOpen(false)}>Home</a></li>
          <li><a href="#menu" onClick={() => setIsOpen(false)}>Menu</a></li>
          <li><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
          <li><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
          <li><button className="theme-btn" onClick={toggleTheme}>{theme === 'dark' ? '☀️' : '🌙'}</button></li>
        </ul>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg"></div>
      <div className="hero-content">
        <div className="hero-badge">Welcome to</div>
        <h1 className="hero-title">Trogon</h1>
        <p className="hero-tagline">Best Pizza in Town</p>
        <div className="hero-cta">
          <a href="#menu" className="btn-primary">View Menu</a>
          <a href="#contact" className="btn-secondary">Order Now</a>
        </div>
      </div>
      <div className="hero-scroll">
        <span>Scroll</span>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
}

function MenuSection({ title, items }) {
  return (
    <div className="menu-category">
      <FadeIn>
        <h3 className="category-title">{title}</h3>
      </FadeIn>
      <div className="menu-grid">
        {items.map((item, index) => (
          <SlideIn key={item.id} direction="up" delay={index * 50}>
            <div className="menu-card">
              <div className="card-image">
                <img src={item.image} alt={item.name} loading="lazy" />
                <div className="card-overlay"></div>
              </div>
              <div className="card-content">
                <h4>{item.name}</h4>
                <span className="card-price">{item.price}</span>
              </div>
            </div>
          </SlideIn>
        ))}
      </div>
    </div>
  );
}

function Menu() {
  const [activeTab, setActiveTab] = useState('starters');

  const tabs = [
    { id: 'starters', label: 'Starters' },
    { id: 'pizza', label: 'Pizza' },
    { id: 'indian', label: 'Indian' },
    { id: 'shakes', label: 'Shakes' },
    { id: 'desserts', label: 'Desserts' }
  ];

  const menuData = {
    starters: menuItems.startes,
    pizza: menuItems.pizza,
    indian: menuItems.indian,
    shakes: menuItems.shakes,
    desserts: menuItems.desserts
  };

  return (
    <section id="menu" className="menu-section">
      <div className="section-container">
        <FadeIn>
          <div className="section-header">
            <span className="section-subtitle">Our Menu</span>
            <h2 className="section-title">Explore Delicious Food</h2>
          </div>
        </FadeIn>
        
        <FadeIn delay={100}>
          <div className="menu-tabs">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </FadeIn>

        <div className="menu-content">
          <MenuSection title="" items={menuData[activeTab]} />
        </div>
      </div>
    </section>
  );
}

function Banner() {
  return (
    <section className="banner-section">
      <div className="banner-bg"></div>
      <FadeIn>
        <div className="banner-content">
          <h2>Fresh Ingredients, Amazing Taste</h2>
          <p>Experience the best flavors crafted with love</p>
        </div>
      </FadeIn>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <div className="about-grid">
          <SlideIn direction="left">
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=500&fit=crop" alt="Restaurant" loading="lazy" />
              <div className="about-image-accent"></div>
            </div>
          </SlideIn>
          <SlideIn direction="right" delay={100}>
            <div className="about-content">
              <span className="section-subtitle">About Us</span>
              <h2 className="section-title">Welcome to Trogon</h2>
              <p>
                At Trogon Restaurant, we believe great food brings people together. 
                Our chefs craft each dish with passion, using the freshest ingredients 
                to deliver an unforgettable dining experience.
              </p>
              <p>
                From authentic Indian cuisine to mouthwatering pizzas and refreshing shakes, 
                we have something to satisfy every craving.
              </p>
              <div className="rating-cards">
                <div className="rating-card">
                  <span className="rating-value">{restaurantInfo.diningRating}</span>
                  <span className="rating-label">Dining Rating</span>
                  <div className="rating-stars">⭐⭐⭐</div>
                </div>
                <div className="rating-card">
                  <span className="rating-value">{restaurantInfo.deliveryRating}</span>
                  <span className="rating-label">Delivery Rating</span>
                  <div className="rating-stars">⭐⭐⭐⭐</div>
                </div>
              </div>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! We will contact you soon.');
    setFormData({ name: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <FadeIn>
          <div className="section-header">
            <span className="section-subtitle">Contact Us</span>
            <h2 className="section-title">Get In Touch</h2>
          </div>
        </FadeIn>
        
        <div className="contact-grid">
          <FadeIn>
            <div className="contact-info">
              <div className="info-card">
                <div className="info-icon">📍</div>
                <h4>Location</h4>
                <p>{restaurantInfo.location}</p>
              </div>
              <div className="info-card">
                <div className="info-icon">📞</div>
                <h4>Phone</h4>
                <p>{restaurantInfo.phone}</p>
              </div>
              <div className="info-card">
                <div className="info-icon">🕐</div>
                <h4>Hours</h4>
                <p>Open Daily<br/>11:00 AM - 11:00 PM</p>
              </div>
            </div>
          </FadeIn>
          
          <FadeIn delay={150}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
              />
              <textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
              ></textarea>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <FadeIn>
          <div className="footer-logo">
            <span className="logo-icon">🍕</span>
            <span>Trogon</span>
          </div>
        </FadeIn>
        <FadeIn delay={100}>
          <p className="footer-tagline">{restaurantInfo.tagline}</p>
        </FadeIn>
        <FadeIn delay={200}>
          <div className="social-links">
            <a href="#" className="social-link">f</a>
            <a href="#" className="social-link">in</a>
            <a href="#" className="social-link">tw</a>
          </div>
        </FadeIn>
        <FadeIn delay={300}>
          <p className="copyright">© 2024 Trogon Restaurant. All rights reserved.</p>
        </FadeIn>
      </div>
    </footer>
  );
}

function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return (
    <div className="App">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <Menu />
      <Banner />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
