import React from 'react';

const AboutUs = () => {
  const cardStyle = {
    background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.2)',
    transition: 'all 0.3s ease'
  };

  const hoverStyle = {
    transform: 'translateY(-5px)',
    boxShadow: '0 15px 35px rgba(0,0,0,0.2)'
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, #064e3b 0%, #0f766e 50%, #065f46 100%)',
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        width: '200px',
        height: '200px',
        background: 'radial-gradient(circle, rgba(34,197,94,0.3) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 6s ease-in-out infinite'
      }}></div>
      
      <div style={{
        position: 'absolute',
        top: '60%',
        right: '15%',
        width: '150px',
        height: '150px',
        background: 'radial-gradient(circle, rgba(16,185,129,0.3) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'float 8s ease-in-out infinite reverse'
      }}></div>

      {/* Floating Icons */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '20%',
        fontSize: '4rem',
        opacity: '0.2',
        animation: 'floatSlow 10s ease-in-out infinite'
      }}>🌿</div>
      
      <div style={{
        position: 'absolute',
        top: '70%',
        right: '25%',
        fontSize: '3rem',
        opacity: '0.15',
        animation: 'floatSlow 12s ease-in-out infinite reverse'
      }}>🍃</div>

      <div className="container py-5" style={{ position: 'relative', zIndex: 10 }}>
        {/* Hero Section */}
        <div className="text-center mb-5">
          <h1 className="display-1 fw-bold text-white mb-4" style={{
            background: 'linear-gradient(45deg, #10b981, #34d399, #6ee7b7)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 30px rgba(16,185,129,0.5)'
          }}>
            About Our Journey
          </h1>
          <div style={{
            width: '100px',
            height: '4px',
            background: 'linear-gradient(90deg, #10b981, #34d399)',
            margin: '0 auto',
            borderRadius: '2px'
          }}></div>
        </div>

        {/* Main Introduction Card */}
        <div className="card mb-5 border-0" 
             style={{...cardStyle, borderRadius: '25px'}}
             onMouseEnter={(e) => Object.assign(e.target.style, hoverStyle)}
             onMouseLeave={(e) => {
               e.target.style.transform = 'translateY(0)';
               e.target.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
             }}>
          <div className="card-body p-5">
            <div className="d-flex align-items-center mb-4">
              <div className="rounded-circle me-3 d-flex align-items-center justify-content-center" 
                   style={{
                     width: '60px',
                     height: '60px',
                     background: 'linear-gradient(45deg, #10b981, #059669)',
                     fontSize: '1.5rem'
                   }}>
                🌿
              </div>
              <h2 className="text-white fw-bold mb-0">Medicinal Leaf Detection System</h2>
            </div>
            
            <p className="text-light fs-5 mb-4 lh-lg">
              Welcome to an innovative fusion of ancient wisdom and cutting-edge technology. This project represents the culmination of academic excellence and passion for preserving traditional medicinal knowledge.
            </p>

            <div className="card border-0 p-4" style={{
              background: 'linear-gradient(45deg, rgba(16,185,129,0.2), rgba(5,150,105,0.2))',
              borderRadius: '20px',
              border: '1px solid rgba(16,185,129,0.3)'
            }}>
              <div className="d-flex align-items-center mb-3">
                <div className="rounded-circle me-3 d-flex align-items-center justify-content-center" 
                     style={{
                       width: '70px',
                       height: '70px',
                       background: 'linear-gradient(45deg, #34d399, #10b981)',
                       fontSize: '2rem'
                     }}>
                  👨‍🎓
                </div>
                <div>
                  <h3 className="text-white fw-bold mb-1">G Rakshitkumar</h3>
                  <p className="text-light mb-0">MCA Student • MS Ramaiah Institute of Technology</p>
                </div>
              </div>
              <p className="text-light mb-0">
                Passionate about bridging the gap between traditional Ayurvedic knowledge and modern artificial intelligence to create accessible healthcare solutions.
              </p>
            </div>
          </div>
        </div>

        {/* Project Cards Row */}
        <div className="row mb-5">
          <div className="col-md-6 mb-4">
            <div className="card h-100 border-0" 
                 style={{...cardStyle, borderRadius: '25px'}}
                 onMouseEnter={(e) => Object.assign(e.target.style, hoverStyle)}
                 onMouseLeave={(e) => {
                   e.target.style.transform = 'translateY(0)';
                   e.target.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                 }}>
              <div className="card-body p-4">
                <div className="d-flex align-items-center mb-3">
                  <div className="rounded-circle me-3 d-flex align-items-center justify-content-center" 
                       style={{
                         width: '50px',
                         height: '50px',
                         background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)',
                         fontSize: '1.5rem'
                       }}>
                    🎯
                  </div>
                  <h3 className="text-white fw-bold mb-0">Project Purpose</h3>
                </div>
                <p className="text-light">
                  Revolutionize plant identification through advanced machine learning, making traditional medicinal knowledge accessible to everyone. Simply upload a leaf image and discover its healing properties.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="card h-100 border-0" 
                 style={{...cardStyle, borderRadius: '25px'}}
                 onMouseEnter={(e) => Object.assign(e.target.style, hoverStyle)}
                 onMouseLeave={(e) => {
                   e.target.style.transform = 'translateY(0)';
                   e.target.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                 }}>
              <div className="card-body p-4">
                <div className="d-flex align-items-center mb-3">
                  <div className="rounded-circle me-3 d-flex align-items-center justify-content-center" 
                       style={{
                         width: '50px',
                         height: '50px',
                         background: 'linear-gradient(45deg, #ec4899, #ef4444)',
                         fontSize: '1.5rem'
                       }}>
                    💡
                  </div>
                  <h3 className="text-white fw-bold mb-0">Key Features</h3>
                </div>
                <div>
                  <div className="d-flex align-items-center mb-2">
                    <span className="rounded-circle me-2" style={{
                      width: '8px',
                      height: '8px',
                      background: '#10b981',
                      display: 'inline-block'
                    }}></span>
                    <span className="text-light">AI-powered leaf identification</span>
                  </div>
                  <div className="d-flex align-items-center mb-2">
                    <span className="rounded-circle me-2" style={{
                      width: '8px',
                      height: '8px',
                      background: '#34d399',
                      display: 'inline-block'
                    }}></span>
                    <span className="text-light">Comprehensive medicinal insights</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="rounded-circle me-2" style={{
                      width: '8px',
                      height: '8px',
                      background: '#6ee7b7',
                      display: 'inline-block'
                    }}></span>
                    <span className="text-light">Traditional knowledge preservation</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Future Enhancements Card */}
        <div className="card mb-5 border-0" 
             style={{...cardStyle, borderRadius: '25px'}}
             onMouseEnter={(e) => Object.assign(e.target.style, hoverStyle)}
             onMouseLeave={(e) => {
               e.target.style.transform = 'translateY(0)';
               e.target.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
             }}>
          <div className="card-body p-5">
            <div className="d-flex align-items-center mb-4">
              <div className="rounded-circle me-3 d-flex align-items-center justify-content-center" 
                   style={{
                     width: '60px',
                     height: '60px',
                     background: 'linear-gradient(45deg, #8b5cf6, #ec4899)',
                     fontSize: '1.5rem'
                   }}>
                🚀
              </div>
              <h3 className="text-white fw-bold mb-0">Future Vision</h3>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <div className="card border-0 p-3" style={{
                  background: 'linear-gradient(45deg, rgba(139,92,246,0.2), rgba(236,72,153,0.2))',
                  borderRadius: '15px',
                  border: '1px solid rgba(139,92,246,0.3)'
                }}>
                  <h5 className="text-white fw-bold mb-2">📱 Real-time Detection</h5>
                  <p className="text-light small mb-0">Mobile camera integration for instant leaf identification</p>
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <div className="card border-0 p-3" style={{
                  background: 'linear-gradient(45deg, rgba(59,130,246,0.2), rgba(6,182,212,0.2))',
                  borderRadius: '15px',
                  border: '1px solid rgba(59,130,246,0.3)'
                }}>
                  <h5 className="text-white fw-bold mb-2">🩺 Symptom Matching</h5>
                  <p className="text-light small mb-0">AI-powered recommendations based on health symptoms</p>
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <div className="card border-0 p-3" style={{
                  background: 'linear-gradient(45deg, rgba(16,185,129,0.2), rgba(5,150,105,0.2))',
                  borderRadius: '15px',
                  border: '1px solid rgba(16,185,129,0.3)'
                }}>
                  <h5 className="text-white fw-bold mb-2">📺 Video Integration</h5>
                  <p className="text-light small mb-0">YouTube tutorials and verified herbal remedies</p>
                </div>
              </div>
              <div className="col-md-6 mb-3">
                <div className="card border-0 p-3" style={{
                  background: 'linear-gradient(45deg, rgba(249,115,22,0.2), rgba(239,68,68,0.2))',
                  borderRadius: '15px',
                  border: '1px solid rgba(249,115,22,0.3)'
                }}>
                  <h5 className="text-white fw-bold mb-2">🌿 Growing Database</h5>
                  <p className="text-light small mb-0">Expanding collection of Indian medicinal plants</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="card border-0 text-center" 
             style={{
               ...cardStyle,
               borderRadius: '25px',
               background: 'linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(5,150,105,0.2) 100%)',
               border: '1px solid rgba(16,185,129,0.3)'
             }}>
          <div className="card-body p-5">
            <div className="rounded-circle mx-auto mb-4 d-flex align-items-center justify-content-center" 
                 style={{
                   width: '80px',
                   height: '80px',
                   background: 'linear-gradient(45deg, #34d399, #10b981)',
                   fontSize: '2rem'
                 }}>
              💬
            </div>
            <h3 className="text-white fw-bold mb-4">Let's Connect</h3>
            <p className="text-light mb-4 fs-5">
              Have questions, suggestions, or interested in collaboration? I'd love to hear from you and discuss how we can advance medicinal plant research together.
            </p>
            <a href="mailto:grakshitkumar@gmail.com" 
               className="btn btn-lg px-5 py-3 fw-bold"
               style={{
                 background: 'linear-gradient(45deg, #10b981, #059669)',
                 border: 'none',
                 borderRadius: '50px',
                 color: 'white',
                 textDecoration: 'none',
                 transition: 'all 0.3s ease',
                 boxShadow: '0 5px 15px rgba(16,185,129,0.4)'
               }}
               onMouseEnter={(e) => {
                 e.target.style.transform = 'translateY(-2px)';
                 e.target.style.boxShadow = '0 8px 25px rgba(16,185,129,0.6)';
               }}
               onMouseLeave={(e) => {
                 e.target.style.transform = 'translateY(0)';
                 e.target.style.boxShadow = '0 5px 15px rgba(16,185,129,0.4)';
               }}>
              📧 grakshitkumar@gmail.com
            </a>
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
            50% { transform: translateY(-15px) rotate(5deg); }
          }
        `}
      </style>
    </div>
  );
};

export default AboutUs;