import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiHeart, FiAward, FiUsers, FiStar } from 'react-icons/fi';
import '../styles/pages.css';

const About = () => {
  const values = [
    {
      icon: <FiHeart />,
      title: 'Handcrafted with Love',
      description: 'Every candle is carefully hand-poured with attention to detail and love.'
    },
    {
      icon: <FiAward />,
      title: 'Premium Quality',
      description: 'We use only the finest natural ingredients and premium waxes.'
    },
    {
      icon: <FiUsers />,
      title: 'Family Business',
      description: 'A family-owned business with over 20 years of candle-making experience.'
    },
    {
      icon: <FiStar />,
      title: 'Customer Satisfaction',
      description: 'Your happiness is our priority. We stand behind every product we make.'
    }
  ];

  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & Master Candle Maker',
      bio: 'Sarah started CANDLYN with a passion for creating beautiful, fragrant candles that bring joy to people\'s homes.',
      emoji: '🕯️'
    },
    {
      name: 'Mike Johnson',
      role: 'Operations Manager',
      bio: 'Mike ensures every candle meets our high standards and oversees the production process.',
      emoji: '⚙️'
    },
    {
      name: 'Emily Chen',
      role: 'Fragrance Specialist',
      bio: 'Emily carefully selects and blends fragrances to create unique and memorable scents.',
      emoji: '🌸'
    }
  ];

  return (
    <div className="about-container">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="page-section">
          <h1>About CANDLYN</h1>
          <p>
            We are passionate about creating beautiful, handcrafted candles that bring warmth, 
            fragrance, and ambiance to your home. Every candle tells a story of dedication, 
            quality, and love for what we do.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="about-main">
        <div className="about-content">
          {/* Story Section */}
          <section className="story-section">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                CANDLYN was born from a simple desire to create candles that not only look beautiful 
                but also fill your home with the most enchanting fragrances. What started as a hobby 
                in our kitchen has grown into a passion that we're proud to share with you.
              </p>
              <p>
                Each candle is hand-poured with care, using only the finest natural ingredients. 
                We believe that lighting a candle should be more than just illumination – it should 
                be an experience that soothes the soul and creates lasting memories.
              </p>
              <p>
                From our family to yours, we pour love, care, and attention into every candle 
                we create. Each piece is unique, just like the memories you'll make with them.
              </p>
            </div>
            <div className="story-image">
              <img src="/photo1.png" alt="Our candle-making process" />
            </div>
          </section>

          {/* Values Section */}
          <section className="values-section">
            <div className="values-header">
              <h2>Our Values</h2>
              <p>
                These core values guide everything we do, from selecting ingredients to crafting 
                each candle by hand.
              </p>
            </div>
            <div className="values-grid">
              {values.map((value, index) => (
                <div key={index} className="value-card">
                  <div className="value-icon">
                    {value.icon}
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Team Section */}
          <section className="team-section">
            <div className="team-header">
              <h2>Meet Our Team</h2>
              <p>
                The passionate people behind CANDLYN who work tirelessly to bring you 
                the finest handcrafted candles.
              </p>
            </div>
            <div className="team-grid">
              {teamMembers.map((member, index) => (
                <div key={index} className="team-member">
                  <div className="member-photo">
                    {member.emoji}
                  </div>
                  <h3 className="member-name">{member.name}</h3>
                  <p className="member-role">{member.role}</p>
                  <p className="member-bio">{member.bio}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="page-section">
          <h2>Ready to Experience CANDLYN?</h2>
          <p>
            Discover our collection of handcrafted candles and find the perfect fragrance 
            for your home.
          </p>
          <Link to="/products" className="cta-button">
            Shop Our Collection <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;