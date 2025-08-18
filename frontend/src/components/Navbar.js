import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <style jsx>{`
        .navbar-custom {
          background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
        }

        .navbar-custom.scrolled {
          background: linear-gradient(135deg, rgba(40, 167, 69, 0.95) 0%, rgba(32, 201, 151, 0.95) 100%);
          backdrop-filter: blur(15px);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.2);
        }

        .navbar-brand-custom {
          font-size: 1.8rem;
          font-weight: 700;
          color: #ffffff !important;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .navbar-brand-custom:hover {
          transform: translateY(-2px);
          color: #f8f9fa !important;
        }

        .brand-icon {
          width: 32px;
          height: 32px;
          background: linear-gradient(45deg, #ffffff, #e8f5e8);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
          transition: all 0.3s ease;
        }

        .brand-icon:hover {
          transform: rotate(360deg);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        }

        .nav-link-custom {
          color: rgba(255, 255, 255, 0.9) !important;
          font-weight: 500;
          padding: 0.5rem 1rem !important;
          margin: 0 0.25rem;
          border-radius: 25px;
          transition: all 0.3s ease;
          position: relative;
          text-decoration: none;
          background: transparent;
          border: 2px solid transparent;
        }

        .nav-link-custom:hover {
          color: #ffffff !important;
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        .nav-link-custom.active {
          color: #28a745 !important;
          background: rgba(255, 255, 255, 0.95);
          border-color: rgba(255, 255, 255, 0.3);
          font-weight: 600;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .nav-link-custom.active:hover {
          color: #1e7e34 !important;
          background: #ffffff;
        }

        .navbar-toggler-custom {
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 8px;
          padding: 0.5rem;
          transition: all 0.3s ease;
          background: rgba(255, 255, 255, 0.1);
        }

        .navbar-toggler-custom:hover {
          border-color: rgba(255, 255, 255, 0.6);
          background: rgba(255, 255, 255, 0.2);
          transform: scale(1.05);
        }

        .navbar-toggler-custom:focus {
          box-shadow: 0 0 0 0.2rem rgba(255, 255, 255, 0.25);
        }

        .navbar-collapse-custom {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 15px;
          margin-top: 1rem;
          padding: 1rem;
          backdrop-filter: blur(10px);
        }

        @media (min-width: 992px) {
          .navbar-collapse-custom {
            background: transparent;
            margin-top: 0;
            padding: 0;
            backdrop-filter: none;
          }
        }

        .navbar-nav-custom {
          gap: 0.5rem;
        }

        @media (max-width: 991px) {
          .navbar-nav-custom {
            gap: 0.25rem;
          }
          
          .nav-link-custom {
            margin: 0.25rem 0;
            text-align: center;
          }
        }

        .pulse-animation {
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% {
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.4);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(255, 255, 255, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0);
          }
        }

        .navbar-toggler-icon {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba%28255, 255, 255, 0.85%29' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
        }
      `}</style>

      <nav className={`navbar navbar-expand-lg navbar-dark navbar-custom ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container-fluid">
          <Link className="navbar-brand-custom" to="/">
            <div className="brand-icon">
              🌿
            </div>
            LeafCure 360
          </Link>
          
          <button 
            className="navbar-toggler navbar-toggler-custom" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse navbar-collapse-custom" id="navbarNav">
            <ul className="navbar-nav ms-auto navbar-nav-custom">
              <li className="nav-item">
                <NavLink 
                  to="/" 
                  className={({ isActive }) => 
                    `nav-link nav-link-custom ${isActive ? 'active' : ''}`
                  }
                >
                  🏠 Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/symptom-recommendation" 
                  className={({ isActive }) => 
                    `nav-link nav-link-custom ${isActive ? 'active' : ''}`
                  }
                >
                  🔍 Leaf Medicine Finder
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/district-maps" 
                  className={({ isActive }) => 
                    `nav-link nav-link-custom ${isActive ? 'active' : ''}`
                  }
                >
                  🌱 Growable Plant Finder
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/about" 
                  className={({ isActive }) => 
                    `nav-link nav-link-custom ${isActive ? 'active' : ''}`
                  }
                >
                  ℹ️ About Us
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink 
                  to="/leaf-power" 
                  className={({ isActive }) => 
                    `nav-link nav-link-custom ${isActive ? 'active pulse-animation' : ''}`
                  }
                >
                  ⚡ Medicinal Leaf Power
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;