import { useState, useEffect } from 'react';
import './UnplugEvent.css';

function UnplugEvent({ onNavigate }) {
  const [activeDay, setActiveDay] = useState(1);
  const [openFAQ, setOpenFAQ] = useState(null);
  const [navbarSolid, setNavbarSolid] = useState(false);

  // Handle navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setNavbarSolid(true);
      } else {
        setNavbarSolid(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toggle FAQ
  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const scheduleData = {
    1: [
      { time: '10:00 AM', event: 'Check-in & Welcome', icon: '🎯' },
      { time: '11:00 AM', event: 'Ice Breaker Session', icon: '🤝' },
      { time: '01:00 PM', event: 'Lunch by the Lake', icon: '🍽️' },
      { time: '03:00 PM', event: 'Innovation Workshop', icon: '💡' },
      { time: '06:00 PM', event: 'Beach Games', icon: '🏐' },
      { time: '08:00 PM', event: 'Dinner & Bonfire', icon: '🔥' },
    ],
    2: [
      { time: '08:00 AM', event: 'Sunrise Yoga', icon: '🧘' },
      { time: '10:00 AM', event: 'Startup Mentorship', icon: '🚀' },
      { time: '01:00 PM', event: 'Lakeside Lunch', icon: '🍽️' },
      { time: '03:00 PM', event: 'Panel Discussion', icon: '🎤' },
      { time: '05:00 PM', event: 'Water Sports', icon: '🏄' },
      { time: '09:00 PM', event: 'DJ Night', icon: '🎵' },
    ],
    3: [
      { time: '09:00 AM', event: 'Brunch & Networking', icon: '☕' },
      { time: '11:00 AM', event: 'Pitch Sessions', icon: '💼' },
      { time: '02:00 PM', event: 'Closing Ceremony', icon: '🎊' },
      { time: '03:00 PM', event: 'Farewell & Check-out', icon: '👋' },
    ],
  };

  const experiences = [
    {
      title: 'Bonfire Nights',
      description: 'Connect under the stars',
      image: '🔥',
    },
    {
      title: 'Beach Games',
      description: 'Play, compete, bond',
      image: '🏐',
    },
    {
      title: 'Workshops',
      description: 'Learn from the best',
      image: '💡',
    },
    {
      title: 'Networking',
      description: 'Meet your future co-founder',
      image: '🤝',
    },
  ];

  const faqData = [
    {
      question: 'Who can attend UNPLUG?',
      answer: 'UNPLUG is open to all college students who are passionate about startups, technology, and innovation. No prior experience required!',
    },
    {
      question: 'What about travel and accommodation?',
      answer: 'The event includes 3 days and 2 nights of accommodation right by the lake. Transportation from major cities will be arranged for an additional fee.',
    },
    {
      question: 'What is the refund policy?',
      answer: 'Full refund available until 15 days before the event. 50% refund between 15-7 days. No refunds within 7 days of the event.',
    },
    {
      question: 'What should I bring?',
      answer: 'Comfortable clothes, swimwear, toiletries, laptop (optional), sunscreen, and an open mind! We\'ll provide meals, accommodation, and all event materials.',
    },
    {
      question: 'Is it safe?',
      answer: 'Absolutely! We have 24/7 security, trained lifeguards for water activities, and medical support on-site. Your safety is our top priority.',
    },
  ];

  const pricingFeatures = [
    '3 Days, 2 Nights Lakeside Stay',
    'All Meals & Refreshments',
    'Workshop Access & Materials',
    'Networking Sessions',
    'Beach & Water Activities',
    'Bonfire & DJ Night',
    'Mentorship Opportunities',
    'UNPLUG Merchandise Kit',
  ];

  return (
    <div className="unplug-container">
      {/* Navbar */}
      <nav className={`unplug-navbar ${navbarSolid ? 'solid' : ''}`}>
        <div className="navbar-content">
          <div className="navbar-logo" onClick={() => scrollToTop()}>
            UNPLUG
          </div>
          <div className="navbar-links">
            <a onClick={() => scrollToSection('about')}>About</a>
            <a onClick={() => scrollToSection('schedule')}>Schedule</a>
            <a onClick={() => scrollToSection('experience')}>Experience</a>
            <a onClick={() => scrollToSection('pricing')}>Pricing</a>
            <a onClick={() => scrollToSection('faq')}>FAQ</a>
          </div>
          <button className="navbar-cta" onClick={() => alert('Application form opens soon!')}>
            Apply Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">UNPLUG</h1>
          <p className="hero-subtitle">By The Lake</p>
          <p className="hero-tagline">Disconnect from routine. Reconnect with ideas.</p>
          <div className="hero-details">
            <span className="hero-date">📅 March 15-17, 2026</span>
            <span className="hero-location">📍 Lakeside Resort, Lonavala</span>
          </div>
          <div className="hero-cta-buttons">
            <button className="cta-primary" onClick={() => alert('Application form opens soon!')}>
              Apply Now
            </button>
            <button className="cta-secondary" onClick={() => scrollToSection('experience')}>
              Explore the Experience
            </button>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-arrow"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="about-container">
          <div className="about-left">
            <h2 className="section-title">About Unplug</h2>
            <p className="about-text">
              <strong>UNPLUG</strong> is more than just an event—it's a <strong>transformative experience</strong> designed for ambitious college students who want to break free from their daily routine.
            </p>
            <p className="about-text">
              Imagine spending three days by a serene lake, surrounded by like-minded peers, mentors, and innovators. Here, you'll <strong>build projects</strong>, <strong>forge connections</strong>, and <strong>experience personal growth</strong> in ways a classroom never could.
            </p>
            <p className="about-text">
              Whether you're looking to kickstart your startup journey, meet your next co-founder, or simply recharge while learning—UNPLUG is where it happens.
            </p>

            <div className="about-highlights">
              <div className="highlight-card">
                <div className="highlight-icon">🔨</div>
                <h3>Build</h3>
                <p>Hands-on workshops</p>
              </div>
              <div className="highlight-card">
                <div className="highlight-icon">🌐</div>
                <h3>Network</h3>
                <p>Meet innovators</p>
              </div>
              <div className="highlight-card">
                <div className="highlight-icon">✨</div>
                <h3>Experience</h3>
                <p>Unforgettable moments</p>
              </div>
            </div>
          </div>
          <div className="about-right">
            <div className="about-image">
              <div className="image-placeholder">🏖️</div>
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="schedule-section">
        <h2 className="section-title">Event Schedule</h2>
        <div className="schedule-tabs">
          {[1, 2, 3].map((day) => (
            <button
              key={day}
              className={`schedule-tab ${activeDay === day ? 'active' : ''}`}
              onClick={() => setActiveDay(day)}
            >
              Day {day}
            </button>
          ))}
        </div>
        <div className="schedule-timeline">
          {scheduleData[activeDay].map((item, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-time">{item.time}</div>
              <div className="timeline-content">
                <span className="timeline-icon">{item.icon}</span>
                <span className="timeline-event">{item.event}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="experience-section">
        <h2 className="section-title">The Unplug Experience</h2>
        <div className="experience-grid">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-card">
              <div className="experience-image">{exp.image}</div>
              <h3 className="experience-title">{exp.title}</h3>
              <p className="experience-description">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing-section">
        <h2 className="section-title">Investment in Yourself</h2>
        <div className="pricing-card">
          <div className="pricing-badge">Early Bird Offer</div>
          <div className="pricing-amount">₹3,000</div>
          <div className="pricing-subtitle">Limited spots available</div>
          <div className="pricing-details">
            <p className="pricing-dates">📅 March 15-17, 2026</p>
            <p className="pricing-location">📍 Lakeside Resort, Lonavala</p>
          </div>
          <h3 className="pricing-list-title">What This Gives You</h3>
          <ul className="pricing-features">
            {pricingFeatures.map((feature, index) => (
              <li key={index} className="pricing-feature">
                <span className="feature-check">✓</span>
                {feature}
              </li>
            ))}
          </ul>
          <button className="pricing-cta" onClick={() => alert('Application form opens soon!')}>
            Book Your Spot
          </button>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="faq-section">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-container">
          {faqData.map((faq, index) => (
            <div key={index} className="faq-item">
              <button
                className={`faq-question ${openFAQ === index ? 'active' : ''}`}
                onClick={() => toggleFAQ(index)}
              >
                {faq.question}
                <span className="faq-icon">{openFAQ === index ? '−' : '+'}</span>
              </button>
              {openFAQ === index && (
                <div className="faq-answer">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="unplug-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">UNPLUG</h3>
            <p className="footer-tagline">By The Lake</p>
          </div>
          <div className="footer-section">
            <h4>Organized By</h4>
            <p>Innovation Club, Tech University</p>
            <p>Contact: hello@unplug.event</p>
          </div>
          <div className="footer-section">
            <h4>Connect With Us</h4>
            <div className="social-links">
              <a href="#" className="social-icon">📘</a>
              <a href="#" className="social-icon">📷</a>
              <a href="#" className="social-icon">🐦</a>
              <a href="#" className="social-icon">💼</a>
            </div>
          </div>
        </div>
        <button className="back-to-top" onClick={scrollToTop}>
          ↑ Back to Top
        </button>
      </footer>

      {/* Back to AI Buddy Button */}
      <button className="back-to-app" onClick={() => onNavigate('home')}>
        ← Back to AI Buddy
      </button>
    </div>
  );
}

export default UnplugEvent;
