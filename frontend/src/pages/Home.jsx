import React, { useEffect, useRef } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { ArrowRight, Zap, Shield, Eye, Wind } from 'lucide-react';

const Home = () => {
  const observerRef = useRef(null);

  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Intersection Observer for scroll animations
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-visible');
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.scroll-animate');
    animatedElements.forEach((el) => observerRef.current.observe(el));

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const powers = [
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Spider-Sense",
      description: "Precognitive awareness of danger before it happens"
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Super Strength",
      description: "Ability to lift up to 10 tons with enhanced durability"
    },
    {
      icon: <Eye className="w-12 h-12" />,
      title: "Wall-Crawling",
      description: "Adheres to any surface with incredible grip"
    },
    {
      icon: <Wind className="w-12 h-12" />,
      title: "Enhanced Agility",
      description: "Lightning-fast reflexes and acrobatic abilities"
    }
  ];

  const gallery = [
    {
      image: "https://images.unsplash.com/photo-1635805737707-575885ab0820",
      title: "Into the Spider-Verse"
    },
    {
      image: "https://images.unsplash.com/photo-1521714161819-15534968fc5f",
      title: "Guardian of the City"
    },
    {
      image: "https://images.unsplash.com/photo-1524481905007-ea072534b820",
      title: "Web of Destiny"
    },
    {
      image: "https://images.pexels.com/photos/2854693/pexels-photo-2854693.jpeg",
      title: "Urban Legend"
    },
    {
      image: "https://images.pexels.com/photos/2859016/pexels-photo-2859016.jpeg",
      title: "Web Warrior"
    },
    {
      image: "https://images.unsplash.com/photo-1685638698054-bcc80454eafa",
      title: "Silent Protector"
    },
    {
      image: "https://img.freepik.com/free-photo/cartoon-superhero-illustration_23-2151732549.jpg",
      title: "Anime Hero"
    },
    {
      image: "https://img.freepik.com/free-photo/cyberpunk-hero-neon-city_23-2151999288.jpg",
      title: "Neon Nights"
    },
    {
      image: "https://img.freepik.com/free-photo/cyberpunk-heroine-soaring-through-neon-city_23-2152031305.jpg",
      title: "Sky Soaring"
    }
  ];

  const villains = [
    {
      name: "Green Goblin",
      threat: "High",
      image: "https://img.freepik.com/free-photo/futuristic-ninja-digital-art_23-2151234744.jpg"
    },
    {
      name: "Doctor Octopus",
      threat: "Extreme",
      image: "https://img.freepik.com/free-photo/cyberpunk-warrior-with-dual-red-sabers-rainy-neon-city_23-2152031314.jpg"
    },
    {
      name: "Venom",
      threat: "Critical",
      image: "https://img.freepik.com/free-photo/cyberpunk-warrior-with-glowing-katana-neon-city_23-2152031316.jpg"
    }
  ];

  return (
    <div className="spiderman-landing">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="hero-text-container">
            <h1 className="hero-title scroll-animate fade-in-left">
              THE AMAZING
              <span className="hero-gradient-text">SPIDER-MAN</span>
            </h1>
            <p className="hero-subtitle scroll-animate fade-in-left delay-1">
              With great power comes great responsibility
            </p>
            <Button className="hero-button scroll-animate fade-in-left delay-2">
              Explore the Web <ArrowRight className="ml-2" />
            </Button>
          </div>
          <div className="hero-image-container scroll-animate fade-in-right">
            <img 
              src="https://img.freepik.com/free-photo/cartoon-superhero-illustration_23-2151732560.jpg" 
              alt="Spider-Man Hero"
              className="hero-image"
            />
          </div>
        </div>
        <div className="hero-web-pattern"></div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-image-wrapper scroll-animate slide-in-left">
            <img 
              src="https://img.freepik.com/free-photo/cartoon-superhero-illustration_23-2151732549.jpg"
              alt="Spider-Man Story"
              className="about-image"
            />
            <div className="about-image-glow"></div>
          </div>
          <div className="about-content scroll-animate slide-in-right">
            <h2 className="section-title">
              THE STORY OF
              <span className="gradient-text"> A HERO</span>
            </h2>
            <p className="about-text">
              Bitten by a radioactive spider, Peter Parker discovered extraordinary abilities 
              that transformed him into one of Earth's mightiest heroes. From the streets of 
              New York to the far reaches of the multiverse, Spider-Man has become a symbol 
              of hope and justice.
            </p>
            <p className="about-text">
              Balancing life as a student, photographer, and superhero, Peter learned that 
              true strength comes not from powers, but from the choices we make and the people 
              we protect.
            </p>
          </div>
        </div>
      </section>

      {/* Powers Section */}
      <section className="powers-section">
        <div className="powers-header scroll-animate fade-in-up">
          <h2 className="section-title text-center">
            SUPERHUMAN <span className="gradient-text">ABILITIES</span>
          </h2>
          <p className="powers-subtitle">Enhanced beyond human limits</p>
        </div>
        <div className="powers-grid">
          {powers.map((power, index) => (
            <Card key={index} className={`power-card scroll-animate scale-in delay-${index + 1}`}>
              <div className="power-icon">{power.icon}</div>
              <h3 className="power-title">{power.title}</h3>
              <p className="power-description">{power.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Gallery Section - NEW DEDICATED SECTION */}
      <section className="gallery-section">
        <div className="gallery-header scroll-animate fade-in-up">
          <h2 className="section-title text-center">
            SPIDER-MAN <span className="gradient-text">GALLERY</span>
          </h2>
          <p className="gallery-subtitle">Witness the hero in action across dimensions</p>
        </div>
        <div className="gallery-masonry">
          {gallery.map((item, index) => (
            <div key={index} className={`gallery-item scroll-animate zoom-in delay-${(index % 3) + 1}`}>
              <img src={item.image} alt={item.title} className="gallery-image" />
              <div className="gallery-overlay">
                <h3 className="gallery-title">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Villains Section */}
      <section className="villains-section">
        <div className="villains-header scroll-animate fade-in-up">
          <h2 className="section-title text-center">
            ROGUES <span className="gradient-text-red">GALLERY</span>
          </h2>
          <p className="villains-subtitle">The deadliest foes Spider-Man has ever faced</p>
        </div>
        <div className="villains-grid">
          {villains.map((villain, index) => (
            <div key={index} className={`villain-card scroll-animate flip-in delay-${index + 1}`}>
              <div className="villain-image-wrapper">
                <img src={villain.image} alt={villain.name} className="villain-image" />
                <div className="villain-threat-badge">{villain.threat}</div>
              </div>
              <h3 className="villain-name">{villain.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content scroll-animate bounce-in">
          <h2 className="cta-title">
            JOIN THE <span className="gradient-text">SPIDER-VERSE</span>
          </h2>
          <p className="cta-subtitle">
            Be part of the amazing adventures and witness heroic moments
          </p>
          <div className="cta-buttons">
            <Button className="cta-button-primary">
              Get Started
            </Button>
            <Button variant="outline" className="cta-button-secondary">
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;