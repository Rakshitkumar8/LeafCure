import React from 'react';

const Footer = () => {
  const footerStyle = {
    background: 'linear-gradient(135deg, #064e3b 0%, #0f766e 50%, #065f46 100%)',
    position: 'relative',
    overflow: 'hidden'
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '20px',
    transition: 'all 0.3s ease'
  };

  const linkHoverStyle = {
    color: '#34d399',
    transform: 'translateX(5px)',
    transition: 'all 0.3s ease'
  };

  return (
    <footer style={footerStyle} className="text-white mt-5 py-5 position-relative">
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: '-50px',
        left: '-50px',
        width: '200px',
        height: '200px',
        background: 'radial-gradient(circle, rgba(52, 211, 153, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite'
      }}></div>
      
      <div style={{
        position: 'absolute',
        bottom: '-50px',
        right: '-50px',
        width: '150px',
        height: '150px',
        background: 'radial-gradient(circle, rgba(16, 185, 129, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 10s ease-in-out infinite reverse'
      }}></div>

      {/* Decorative Leaves */}
      <div style={{
        position: 'absolute',
        top: '20px',
        right: '10%',
        fontSize: '2rem',
        opacity: '0.2',
        animation: 'floatSlow 12s ease-in-out infinite'
      }}>🌿</div>
      
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '15%',
        fontSize: '1.5rem',
        opacity: '0.15',
        animation: 'floatSlow 15s ease-in-out infinite reverse'
      }}>🍃</div>

      <div className="container position-relative">
        {/* Main Footer Content */}
        <div className="row mb-4">
          {/* Brand Section */}
          <div className="col-md-4 mb-4">
            <div className="card h-100 border-0 p-4" 
                 style={cardStyle}
                 onMouseEnter={(e) => {
                   e.target.style.transform = 'translateY(-5px)';
                   e.target.style.boxShadow = '0 10px 30px rgba(52, 211, 153, 0.2)';
                 }}
                 onMouseLeave={(e) => {
                   e.target.style.transform = 'translateY(0)';
                   e.target.style.boxShadow = 'none';
                 }}>
              <div className="d-flex align-items-center mb-3">
                <div className="rounded-circle me-3 d-flex align-items-center justify-content-center" 
                     style={{
                       width: '50px',
                       height: '50px',
                       background: 'linear-gradient(45deg, #10b981, #34d399)',
                       fontSize: '1.5rem'
                     }}>
                  🌿
                </div>
                <h5 className="mb-0 fw-bold">LeafCure 360</h5>
              </div>
              <p className="text-light mb-0 lh-lg">
                "LeafCure 360: A Smart System for Medicinal Plant Detection, Remedies, and Cultivation Guidance" 
                <span className="ms-2">🌿</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <div className="card h-100 border-0 p-4" 
                 style={cardStyle}
                 onMouseEnter={(e) => {
                   e.target.style.transform = 'translateY(-5px)';
                   e.target.style.boxShadow = '0 10px 30px rgba(52, 211, 153, 0.2)';
                 }}
                 onMouseLeave={(e) => {
                   e.target.style.transform = 'translateY(0)';
                   e.target.style.boxShadow = 'none';
                 }}>
              <div className="d-flex align-items-center mb-3">
                <div className="rounded-circle me-3 d-flex align-items-center justify-content-center" 
                     style={{
                       width: '50px',
                       height: '50px',
                       background: 'linear-gradient(45deg, #3b82f6, #6366f1)',
                       fontSize: '1.5rem'
                     }}>
                  🔗
                </div>
                <h5 className="mb-0 fw-bold">Quick Links</h5>
              </div>
              <ul className="list-unstyled mb-0">
                <li className="mb-2">
                  <a href="/" 
                     className="text-white text-decoration-none d-flex align-items-center"
                     style={{ transition: 'all 0.3s ease' }}
                     onMouseEnter={(e) => Object.assign(e.target.style, linkHoverStyle)}
                     onMouseLeave={(e) => {
                       e.target.style.color = 'white';
                       e.target.style.transform = 'translateX(0)';
                     }}>
                    <span className="me-2">🏠</span> Home
                  </a>
                </li>
                <li className="mb-2">
                  <a href="/about" 
                     className="text-white text-decoration-none d-flex align-items-center"
                     style={{ transition: 'all 0.3s ease' }}
                     onMouseEnter={(e) => Object.assign(e.target.style, linkHoverStyle)}
                     onMouseLeave={(e) => {
                       e.target.style.color = 'white';
                       e.target.style.transform = 'translateX(0)';
                     }}>
                    <span className="me-2">ℹ️</span> About Us
                  </a>
                </li>
                <li className="mb-2">
                  <a href="/detect" 
                     className="text-white text-decoration-none d-flex align-items-center"
                     style={{ transition: 'all 0.3s ease' }}
                     onMouseEnter={(e) => Object.assign(e.target.style, linkHoverStyle)}
                     onMouseLeave={(e) => {
                       e.target.style.color = 'white';
                       e.target.style.transform = 'translateX(0)';
                     }}>
                    <span className="me-2">🔍</span> Detect Leaf
                  </a>
                </li>
                <li className="mb-2">
                  <a href="/contact" 
                     className="text-white text-decoration-none d-flex align-items-center"
                     style={{ transition: 'all 0.3s ease' }}
                     onMouseEnter={(e) => Object.assign(e.target.style, linkHoverStyle)}
                     onMouseLeave={(e) => {
                       e.target.style.color = 'white';
                       e.target.style.transform = 'translateX(0)';
                     }}>
                    <span className="me-2">📞</span> Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-4">
            <div className="card h-100 border-0 p-4" 
                 style={cardStyle}
                 onMouseEnter={(e) => {
                   e.target.style.transform = 'translateY(-5px)';
                   e.target.style.boxShadow = '0 10px 30px rgba(52, 211, 153, 0.2)';
                 }}
                 onMouseLeave={(e) => {
                   e.target.style.transform = 'translateY(0)';
                   e.target.style.boxShadow = 'none';
                 }}>
              <div className="d-flex align-items-center mb-3">
                <div className="rounded-circle me-3 d-flex align-items-center justify-content-center" 
                     style={{
                       width: '50px',
                       height: '50px',
                       background: 'linear-gradient(45deg, #ec4899, #f59e0b)',
                       fontSize: '1.5rem'
                     }}>
                  📧
                </div>
                <h5 className="mb-0 fw-bold">Contact Info</h5>
              </div>
              
              <div className="mb-3">
                <div className="d-flex align-items-center mb-2">
                  <span className="me-2">✉️</span>
                  <span className="text-light">Email:</span>
                </div>
                <a href="mailto:rakshitkumar@email.com" 
                   className="text-white text-decoration-none ms-4"
                   style={{ 
                     transition: 'all 0.3s ease',
                     padding: '8px 16px',
                     borderRadius: '20px',
                     background: 'rgba(52, 211, 153, 0.1)',
                     border: '1px solid rgba(52, 211, 153, 0.3)'
                   }}
                   onMouseEnter={(e) => {
                     e.target.style.background = 'rgba(52, 211, 153, 0.2)';
                     e.target.style.transform = 'translateX(5px)';
                   }}
                   onMouseLeave={(e) => {
                     e.target.style.background = 'rgba(52, 211, 153, 0.1)';
                     e.target.style.transform = 'translateX(0)';
                   }}>
                  rakshitkumar@email.com
                </a>
              </div>

              <div className="d-flex align-items-center">
                <span className="me-2">👨‍💻</span>
                <span className="text-light">© {new Date().getFullYear()} G Rakshitkumar</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="row">
          <div className="col-12">
            <div className="card border-0 p-4 text-center" 
                 style={{
                   ...cardStyle,
                   background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.1), rgba(52, 211, 153, 0.1))',
                   border: '1px solid rgba(52, 211, 153, 0.3)'
                 }}>
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h6 className="mb-0 text-light">
                    <span className="me-2">🌱</span>
                    Preserving Traditional Wisdom Through Modern Technology
                    <span className="ms-2">🌱</span>
                  </h6>
                </div>
                <div className="col-md-4 text-md-end">
                  <div className="d-inline-flex">
                    <div className="me-2" style={{
                      width: '8px',
                      height: '8px',
                      background: '#10b981',
                      borderRadius: '50%',
                      animation: 'pulse 2s infinite'
                    }}></div>
                    <div className="me-2" style={{
                      width: '8px',
                      height: '8px',
                      background: '#34d399',
                      borderRadius: '50%',
                      animation: 'pulse 2s infinite 0.5s'
                    }}></div>
                    <div style={{
                      width: '8px',
                      height: '8px',
                      background: '#6ee7b7',
                      borderRadius: '50%',
                      animation: 'pulse 2s infinite 1s'
                    }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          
          @keyframes floatSlow {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-10px) rotate(5deg); }
          }

          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;