import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleStart = () => {
    navigate('/leaf-detection');
  };

  const backgroundImages = [
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    'https://images.unsplash.com/photo-1572276596237-5db2c3e16c5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
  ];

  return (
    <>
      <style jsx>{`
        .hero-container {
          position: relative;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 2rem;
          overflow: hidden;
        }

        .background-slider {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -3;
        }

        .background-slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          transition: opacity 2s ease-in-out;
          opacity: 0;
        }

        .background-slide.active {
          opacity: 1;
        }

        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            135deg,
            rgba(40, 167, 69, 0.8) 0%,
            rgba(32, 201, 151, 0.7) 50%,
            rgba(13, 110, 253, 0.6) 100%
          );
          z-index: -2;
        }

        .floating-particles {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          pointer-events: none;
        }

        .particle {
          position: absolute;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          animation: float 6s ease-in-out infinite;
        }

        .particle:nth-child(1) {
          top: 20%;
          left: 20%;
          width: 10px;
          height: 10px;
          animation-delay: 0s;
        }

        .particle:nth-child(2) {
          top: 60%;
          left: 80%;
          width: 15px;
          height: 15px;
          animation-delay: 2s;
        }

        .particle:nth-child(3) {
          top: 80%;
          left: 10%;
          width: 8px;
          height: 8px;
          animation-delay: 4s;
        }

        .particle:nth-child(4) {
          top: 30%;
          left: 70%;
          width: 12px;
          height: 12px;
          animation-delay: 1s;
        }

        .particle:nth-child(5) {
          top: 10%;
          left: 60%;
          width: 6px;
          height: 6px;
          animation-delay: 3s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }

        .hero-content {
          text-align: center;
          z-index: 1;
          max-width: 900px;
          opacity: 0;
          transform: translateY(50px);
          animation: fadeInUp 1s ease-out forwards;
        }

        @keyframes fadeInUp {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 2rem;
          text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.7);
          background: linear-gradient(135deg, #ffffff, #e8f5e8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.2;
          animation: glow 2s ease-in-out infinite alternate;
        }

        @keyframes glow {
          from {
            text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.7);
          }
          to {
            text-shadow: 2px 2px 20px rgba(255, 255, 255, 0.5);
          }
        }

        .hero-subtitle {
          font-size: 1.4rem;
          color: rgba(255, 255, 255, 0.95);
          margin-bottom: 3rem;
          text-shadow: 1px 1px 5px rgba(0, 0, 0, 0.7);
          font-weight: 400;
          line-height: 1.6;
        }

        .hero-button {
          background: linear-gradient(135deg, #28a745, #20c997);
          border: none;
          color: white;
          font-size: 1.3rem;
          font-weight: 600;
          padding: 1rem 3rem;
          border-radius: 50px;
          box-shadow: 0 10px 30px rgba(40, 167, 69, 0.4);
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
          position: relative;
          overflow: hidden;
        }

        .hero-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          transition: left 0.5s;
        }

        .hero-button:hover::before {
          left: 100%;
        }

        .hero-button:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(40, 167, 69, 0.6);
          background: linear-gradient(135deg, #34ce57, #2dd4a7);
        }

        .hero-button:active {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(40, 167, 69, 0.5);
        }

        .feature-cards {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 2rem;
          margin-top: 4rem;
          opacity: 0;
          animation: fadeIn 1s ease-out 0.5s forwards;
        }

        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }

        .feature-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          padding: 2rem;
          min-width: 250px;
          text-align: center;
          color: white;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .feature-card:hover {
          transform: translateY(-10px);
          background: rgba(255, 255, 255, 0.2);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }

        .feature-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          display: block;
        }

        .feature-title {
          font-size: 1.2rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .feature-description {
          font-size: 0.9rem;
          opacity: 0.9;
          line-height: 1.4;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          color: rgba(255, 255, 255, 0.7);
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          40% {
            transform: translateX(-50%) translateY(-10px);
          }
          60% {
            transform: translateX(-50%) translateY(-5px);
          }
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          
          .hero-subtitle {
            font-size: 1.1rem;
          }
          
          .hero-button {
            font-size: 1.1rem;
            padding: 0.8rem 2rem;
          }
          
          .feature-cards {
            flex-direction: column;
            align-items: center;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }
          
          .hero-container {
            padding: 1rem;
          }
        }
      `}</style>

      <div className="hero-container">
        {/* Background Slider */}
        <div className="background-slider">
          {backgroundImages.map((img, index) => (
            <div
              key={index}
              className={`background-slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url(${img})` }}
            />
          ))}
        </div>

        {/* Overlay
        <div className="overlay" /> */}

        {/* Floating Particles */}
        <div className="floating-particles">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="particle" />
          ))}
        </div>

        {/* Hero Content */}
        <div className={`hero-content ${isVisible ? 'visible' : ''}`}>
          <h1 className="hero-title">
            LeafCure 360 🌿
          </h1>
          
          <p className="hero-subtitle">
            A Smart System for Medicinal Plant Detection, Remedies, and Cultivation Guidance
          </p>

          <button className="btn hero-button" onClick={handleStart}>
            🚀 Get Started
          </button>

          {/* Feature Cards */}
          <div className="feature-cards">
            <div className="feature-card">
              <span className="feature-icon">🔍</span>
              <div className="feature-title">Plant Detection</div>
              <div className="feature-description">
                AI-powered identification of medicinal plants
              </div>
            </div>
            
            <div className="feature-card">
              <span className="feature-icon">💊</span>
              <div className="feature-title">Natural Remedies</div>
              <div className="feature-description">
                Traditional medicine recommendations
              </div>
            </div>
            
            <div className="feature-card">
              <span className="feature-icon">🌱</span>
              <div className="feature-title">Cultivation Guide</div>
              <div className="feature-description">
                Expert guidance for growing medicinal plants
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div style={{ fontSize: '2rem' }}>↓</div>
          <div style={{ fontSize: '0.8rem' }}>Scroll to explore</div>
        </div>
      </div>
    </>
  );
};

export default Home;