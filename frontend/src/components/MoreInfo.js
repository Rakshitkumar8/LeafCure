import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import plantInfo from '../data/plantInfo';

const MoreInfo = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { plantData } = location.state || {};
  const [isLoaded, setIsLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 300);
  }, []);

  if (!plantData) {
    return (
      <div className="error-container">
        <style jsx>{`
          .error-container {
            min-height: 100vh;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
          }
          .error-card {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            border-radius: 25px;
            padding: 3rem;
            text-align: center;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
            max-width: 500px;
          }
          .error-icon {
            font-size: 4rem;
            margin-bottom: 1rem;
            color: #dc3545;
          }
          .error-title {
            font-size: 1.5rem;
            font-weight: 600;
            color: #495057;
            margin-bottom: 1rem;
          }
          .error-button {
            background: linear-gradient(135deg, #28a745, #20c997);
            border: none;
            color: white;
            padding: 0.8rem 2rem;
            border-radius: 50px;
            font-weight: 600;
            transition: all 0.3s ease;
            text-decoration: none;
            display: inline-block;
            margin-top: 1rem;
          }
          .error-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 30px rgba(40, 167, 69, 0.4);
            color: white;
            text-decoration: none;
          }
        `}</style>
        <div className="error-card">
          <div className="error-icon">🚫</div>
          <h2 className="error-title">No Plant Data Found</h2>
          <p>Please go back and detect a plant first.</p>
          <Link to="/leaf-detection" className="error-button">
            🔍 Detect Plant
          </Link>
        </div>
      </div>
    );
  }

  const plantName = plantData.commonName?.toLowerCase() || '';
  const scientificName = plantData.scientificName?.toLowerCase() || '';
  const simplify = str => str.toLowerCase().trim();

  const match = Object.values(plantInfo).find(info => {
    const common = simplify(info.commonName);
    const scientific = simplify(info.scientificName);
    const keywords = info.keywords.map(k => simplify(k));

    return (
      common.includes(plantName) || plantName.includes(common) ||
      scientific === scientificName ||
      keywords.some(keyword =>
        keyword.includes(plantName) || plantName.includes(keyword)
      )
    );
  });

  if (!match) {
    return (
      <div className="no-info-container">
        <style jsx>{`
          .no-info-container {
            min-height: 100vh;
            background: linear-gradient(135deg, #ffeaa7 0%, #fab1a0 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
          }
          .no-info-card {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            border-radius: 25px;
            padding: 3rem;
            text-align: center;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
            max-width: 500px;
          }
          .no-info-icon {
            font-size: 4rem;
            margin-bottom: 1rem;
            color: #f39c12;
          }
          .no-info-title {
            font-size: 1.5rem;
            font-weight: 600;
            color: #495057;
            margin-bottom: 1rem;
          }
          .no-info-button {
            background: linear-gradient(135deg, #17a2b8, #20c997);
            border: none;
            color: white;
            padding: 0.8rem 2rem;
            border-radius: 50px;
            font-weight: 600;
            transition: all 0.3s ease;
            text-decoration: none;
            display: inline-block;
            margin: 0.5rem;
          }
          .no-info-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 30px rgba(23, 162, 184, 0.4);
            color: white;
            text-decoration: none;
          }
        `}</style>
        <div className="no-info-card">
          <div className="no-info-icon">⚠️</div>
          <h2 className="no-info-title">Information Not Available</h2>
          <p>We couldn't find detailed information for <strong>{plantData.commonName}</strong> in our database.</p>
          <p>Try detecting another plant or contact our support team.</p>
          <Link to="/leaf-detection" className="no-info-button">
            🔍 Try Again
          </Link>
          <Link to="/" className="no-info-button">
            🏠 Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <style jsx>{`
        .info-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 2rem 0;
          position: relative;
        }

        .info-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="1" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23dots)"/></svg>') repeat;
          opacity: 0.3;
          z-index: 1;
        }

        .main-content {
          position: relative;
          z-index: 2;
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s ease;
        }

        .main-content.loaded {
          opacity: 1;
          transform: translateY(0);
        }

        .breadcrumb-custom {
          background: transparent;
          padding: 1rem 0;
          margin-bottom: 2rem;
        }

        .breadcrumb-custom .breadcrumb-item {
          color: rgba(255, 255, 255, 0.8);
        }

        .breadcrumb-custom .breadcrumb-item.active {
          color: #ffffff;
        }

        .breadcrumb-custom .breadcrumb-item a {
          color: rgba(255, 255, 255, 0.9);
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .breadcrumb-custom .breadcrumb-item a:hover {
          color: #ffffff;
        }

        .info-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border-radius: 25px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.3);
          overflow: hidden;
          margin-bottom: 2rem;
        }

        .card-header {
          background: linear-gradient(135deg, #28a745, #20c997);
          color: white;
          padding: 2rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .card-header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M20 20 L80 80 M80 20 L20 80" stroke="rgba(255,255,255,0.1)" stroke-width="2" fill="none"/></svg>') repeat;
          opacity: 0.3;
        }

        .plant-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
          position: relative;
          z-index: 1;
        }

        .plant-scientific {
          font-size: 1.2rem;
          font-style: italic;
          opacity: 0.9;
          position: relative;
          z-index: 1;
        }

        .plant-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          display: block;
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        .tab-navigation {
          display: flex;
          background: rgba(248, 249, 250, 0.8);
          border-radius: 15px;
          padding: 0.5rem;
          margin: 2rem;
          gap: 0.5rem;
        }

        .tab-button {
          flex: 1;
          background: transparent;
          border: none;
          padding: 1rem;
          border-radius: 10px;
          font-weight: 600;
          color: #6c757d;
          transition: all 0.3s ease;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .tab-button.active {
          background: linear-gradient(135deg, #28a745, #20c997);
          color: white;
          box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
        }

        .tab-button:hover:not(.active) {
          background: rgba(40, 167, 69, 0.1);
          color: #28a745;
        }

        .tab-content {
          padding: 2rem;
        }

        .description-section {
          background: linear-gradient(135deg, #f8f9fa, #e9ecef);
          border-radius: 15px;
          padding: 2rem;
          margin-bottom: 2rem;
          border-left: 5px solid #28a745;
        }

        .description-text {
          font-size: 1.1rem;
          line-height: 1.6;
          color: #495057;
          margin: 0;
        }

        .uses-section {
          background: linear-gradient(135deg, #e8f5e8, #d4edda);
          border-radius: 15px;
          padding: 2rem;
          margin-bottom: 2rem;
        }

        .uses-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #155724;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .uses-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .uses-item {
          background: rgba(255, 255, 255, 0.8);
          border-radius: 10px;
          padding: 1rem;
          margin-bottom: 0.5rem;
          border-left: 4px solid #28a745;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .uses-item:hover {
          transform: translateX(5px);
          box-shadow: 0 4px 15px rgba(40, 167, 69, 0.2);
        }

        .video-section {
          background: linear-gradient(135deg, #f8f9fa, #e9ecef);
          border-radius: 15px;
          padding: 2rem;
          text-align: center;
        }

        .video-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #495057;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .video-container {
          position: relative;
          width: 100%;
          max-width: 600px;
          margin: 0 auto;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
          background: #000;
        }

        .video-iframe {
          width: 100%;
          height: 350px;
          border: none;
          display: block;
        }

        .back-button {
          background: linear-gradient(135deg, #6c757d, #5a6268);
          border: none;
          color: white;
          padding: 0.8rem 2rem;
          border-radius: 50px;
          font-weight: 600;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 2rem;
        }

        .back-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(108, 117, 125, 0.4);
          color: white;
          text-decoration: none;
        }

        .detection-info {
          background: linear-gradient(135deg, #d1ecf1, #bee5eb);
          border-radius: 15px;
          padding: 1.5rem;
          margin-bottom: 2rem;
          border-left: 4px solid #17a2b8;
        }

        .detection-info h6 {
          color: #0c5460;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .detection-info p {
          color: #0c5460;
          margin: 0;
        }

        @media (max-width: 768px) {
          .plant-title {
            font-size: 2rem;
          }
          
          .tab-navigation {
            flex-direction: column;
            gap: 0.25rem;
          }
          
          .tab-button {
            padding: 0.8rem;
          }
          
          .video-iframe {
            height: 250px;
          }
        }
      `}</style>

      <div className="info-container">
        <div className="container">
          <div className={`main-content ${isLoaded ? 'loaded' : ''}`}>
            {/* Breadcrumb */}
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb breadcrumb-custom">
                <li className="breadcrumb-item">
                  <Link to="/">Home</Link>
                </li>
                <li className="breadcrumb-item">
                  <Link to="/leaf-detection">Leaf Detection</Link>
                </li>
                <li className="breadcrumb-item active">Plant Information</li>
              </ol>
            </nav>

            {/* Back Button */}
            <button 
              className="back-button"
              onClick={() => navigate(-1)}
            >
              ← Back to Detection
            </button>

            {/* Main Card */}
            <div className="info-card">
              {/* Header */}
              <div className="card-header">
                <span className="plant-icon">🌿</span>
                <h1 className="plant-title">{match.commonName}</h1>
                <p className="plant-scientific">{match.scientificName}</p>
              </div>

              {/* Detection Info */}
              <div className="tab-content">
                <div className="detection-info">
                  <h6>🔍 Detection Results</h6>
                  <p>Detected as: <strong>{plantData.commonName}</strong> (<em>{plantData.scientificName}</em>)</p>
                </div>
              </div>

              {/* Tab Navigation */}
              <div className="tab-navigation">
                <button
                  className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
                  onClick={() => setActiveTab('overview')}
                >
                  📋 Overview
                </button>
                <button
                  className={`tab-button ${activeTab === 'uses' ? 'active' : ''}`}
                  onClick={() => setActiveTab('uses')}
                >
                  🌿 Uses
                </button>
                <button
                  className={`tab-button ${activeTab === 'video' ? 'active' : ''}`}
                  onClick={() => setActiveTab('video')}
                >
                  🎥 Video
                </button>
              </div>

              {/* Tab Content */}
              <div className="tab-content">
                {activeTab === 'overview' && (
                  <div className="description-section">
                    <p className="description-text">{match.description}</p>
                  </div>
                )}

                {activeTab === 'uses' && (
                  <div className="uses-section">
                    <h3 className="uses-title">
                      🌿 Common Uses & Benefits
                    </h3>
                    <ul className="uses-list">
                      {Array.isArray(match.uses)
                        ? match.uses.map((use, index) => (
                            <li key={index} className="uses-item">
                              <span>✓</span>
                              <span>{use}</span>
                            </li>
                          ))
                        : <li className="uses-item">
                            <span>✓</span>
                            <span>{match.uses}</span>
                          </li>
                      }
                    </ul>
                  </div>
                )}

                {activeTab === 'video' && (
                  <div className="video-section">
                    <h3 className="video-title">
                      🎥 Learn More About {match.commonName}
                    </h3>
                    <div className="video-container">
                      <iframe
                        src={match.video}
                        title={`${match.commonName} Video`}
                        className="video-iframe"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MoreInfo;