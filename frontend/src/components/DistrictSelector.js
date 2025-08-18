import React, { useState, useEffect } from "react";

// Mock data for demonstration
const karnatakaPlantData = {
  "Bagalkot": {
    soilTypes: {
      "black": {
        water: {
          high: ["Ashwagandha", "Neem"],
          medium: ["Amla", "Tulsi"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Ballari": {
    soilTypes: {
      "red": {
        water: {
          high: ["Aloe Vera", "Turmeric"],
          medium: ["Basil", "Mint"],
          low: ["Insulin Plant"]
        }
      }
    }
  },
  "Belagavi": {
    soilTypes: {
      "laterite": {
        water: {
          high: ["Tulsi", "Brahmi"],
          medium: ["Amla"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Bengaluru Rural": {
    soilTypes: {
      "red": {
        water: {
          high: ["Aloe Vera", "Turmeric"],
          medium: ["Mint", "Lemon Grass"],
          low: ["Ashwagandha"]
        }
      }
    }
  },
  "Bengaluru Urban": {
    soilTypes: {
      "red": {
        water: {
          high: ["Brahmi", "Gotu Kola"],
          medium: ["Tulsi"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Bidar": {
    soilTypes: {
      "black": {
        water: {
          high: ["Neem", "Amla"],
          medium: ["Tulsi"],
          low: ["Ashwagandha"]
        }
      }
    }
  },
  "Chamarajanagar": {
    soilTypes: {
      "red": {
        water: {
          high: ["Aloe Vera"],
          medium: ["Basil"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Chikkaballapur": {
    soilTypes: {
      "red": {
        water: {
          high: ["Turmeric"],
          medium: ["Tulsi"],
          low: ["Ashwagandha"]
        }
      }
    }
  },
  "Chikkamagaluru": {
    soilTypes: {
      "laterite": {
        water: {
          high: ["Brahmi", "Gotu Kola"],
          medium: ["Amla"],
          low: ["Neem"]
        }
      }
    }
  },
  "Chitradurga": {
    soilTypes: {
      "black": {
        water: {
          high: ["Neem"],
          medium: ["Tulsi"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Dakshina Kannada": {
    soilTypes: {
      "laterite": {
        water: {
          high: ["Tulsi", "Brahmi", "Peppermint"],
          medium: ["Neem"],
          low: ["Ashwagandha"]
        }
      }
    }
  },
  "Davanagere": {
    soilTypes: {
      "black": {
        water: {
          high: ["Turmeric"],
          medium: ["Amla"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Dharwad": {
    soilTypes: {
      "laterite": {
        water: {
          high: ["Tulsi"],
          medium: ["Neem"],
          low: ["Ashwagandha"]
        }
      }
    }
  },
  "Gadag": {
    soilTypes: {
      "black": {
        water: {
          high: ["Neem"],
          medium: ["Tulsi"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Hassan": {
    soilTypes: {
      "red": {
        water: {
          high: ["Brahmi"],
          medium: ["Tulsi"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Haveri": {
    soilTypes: {
      "black": {
        water: {
          high: ["Neem"],
          medium: ["Turmeric"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Kalaburagi": {
    soilTypes: {
      "black": {
        water: {
          high: ["Ashwagandha"],
          medium: ["Tulsi"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Kodagu": {
    soilTypes: {
      "laterite": {
        water: {
          high: ["Brahmi", "Gotu Kola"],
          medium: ["Neem"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Kolar": {
    soilTypes: {
      "red": {
        water: {
          high: ["Tulsi"],
          medium: ["Mint"],
          low: ["Ashwagandha"]
        }
      }
    }
  },
  "Koppal": {
    soilTypes: {
      "black": {
        water: {
          high: ["Neem"],
          medium: ["Tulsi"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Mandya": {
    soilTypes: {
      "red": {
        water: {
          high: ["Aloe Vera"],
          medium: ["Mint"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Mysuru": {
    soilTypes: {
      "red": {
        water: {
          high: ["Turmeric"],
          medium: ["Tulsi"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Raichur": {
    soilTypes: {
      "black": {
        water: {
          high: ["Neem"],
          medium: ["Turmeric"],
          low: ["Ashwagandha"]
        }
      }
    }
  },
  "Ramanagara": {
    soilTypes: {
      "red": {
        water: {
          high: ["Mint"],
          medium: ["Tulsi"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Shivamogga": {
    soilTypes: {
      "laterite": {
        water: {
          high: ["Tulsi"],
          medium: ["Neem"],
          low: ["Ashwagandha"]
        }
      }
    }
  },
  "Tumakuru": {
    soilTypes: {
      "red": {
        water: {
          high: ["Aloe Vera"],
          medium: ["Mint"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Udupi": {
    soilTypes: {
      "laterite": {
        water: {
          high: ["Brahmi", "Peppermint"],
          medium: ["Tulsi"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Uttara Kannada": {
    soilTypes: {
      "laterite": {
        water: {
          high: ["Tulsi", "Ashwagandha"],
          medium: ["Neem"],
          low: ["Giloy"]
        }
      }
    }
  },
  "Vijayapura": {
    soilTypes: {
      "black": {
        water: {
          high: ["Neem", "Amla"],
          medium: ["Tulsi"],
          low: ["Ashwagandha"]
        }
      }
    }
  },
  "Yadgir": {
    soilTypes: {
      "black": {
        water: {
          high: ["Turmeric", "Neem"],
          medium: ["Tulsi"],
          low: ["Giloy"]
        }
      }
    }
  }
};

const DistrictSelector = () => {
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedWater, setSelectedWater] = useState("");
  const [soilType, setSoilType] = useState("");
  const [plants, setPlants] = useState([]);

  const districts = Object.keys(karnatakaPlantData);
  const waterLevels = ["high", "medium", "low"];

  useEffect(() => {
    if (selectedDistrict) {
      const districtData = karnatakaPlantData[selectedDistrict];
      const soil = districtData?.soilTypes ? Object.keys(districtData.soilTypes)[0] : "";
      setSoilType(soil);
    }
  }, [selectedDistrict]);

  useEffect(() => {
    if (selectedDistrict && selectedWater && soilType) {
      const district = karnatakaPlantData[selectedDistrict];
      const waterObj = district?.soilTypes?.[soilType]?.water;
      const plantList = waterObj?.[selectedWater] || [];
      setPlants(plantList);
    } else {
      setPlants([]);
    }
  }, [selectedDistrict, selectedWater, soilType]);

  const getWaterLevelColor = (level) => {
    switch (level) {
      case 'high': return 'primary';
      case 'medium': return 'warning';
      case 'low': return 'danger';
      default: return 'secondary';
    }
  };

  const getWaterLevelIcon = (level) => {
    switch (level) {
      case 'high': return '💧';
      case 'medium': return '🌊';
      case 'low': return '🏜️';
      default: return '💧';
    }
  };

  return (
    <>
      {/* Custom CSS */}
      <style jsx>{`
        .hero-section {
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          min-height: 40vh;
          display: flex;
          align-items: center;
          position: relative;
          overflow: hidden;
        }
        
        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="75" cy="75" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="50" cy="10" r="0.5" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
          opacity: 0.3;
        }
        
        .main-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
          border-radius: 20px;
          position: relative;
          z-index: 2;
        }
        
        .custom-select {
          border: 2px solid #e3f2fd;
          border-radius: 15px;
          padding: 15px 20px;
          font-size: 16px;
          background: #fafafa;
          transition: all 0.3s ease;
          position: relative;
        }
        
        .custom-select:focus {
          border-color: #4fc3f7;
          box-shadow: 0 0 0 0.2rem rgba(79, 195, 247, 0.25);
          background: white;
          outline: none;
        }
        
        .custom-select:hover {
          border-color: #29b6f6;
          background: white;
        }
        
        .plant-card {
          background: linear-gradient(135deg, #e8f5e8 0%, #f1f8e9 100%);
          border: 1px solid #c8e6c9;
          border-radius: 15px;
          padding: 20px;
          margin-bottom: 15px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .plant-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
          transition: left 0.5s ease;
        }
        
        .plant-card:hover::before {
          left: 100%;
        }
        
        .plant-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(76, 175, 80, 0.2);
          border-color: #4caf50;
        }
        
        .plant-icon {
          width: 50px;
          height: 50px;
          background: linear-gradient(135deg, #4caf50, #66bb6a);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          margin-right: 15px;
          flex-shrink: 0;
          transition: all 0.3s ease;
        }
        
        .plant-card:hover .plant-icon {
          transform: rotate(360deg);
          background: linear-gradient(135deg, #66bb6a, #4caf50);
        }
        
        .section-title {
          color: #2e7d32;
          font-weight: 600;
          margin-bottom: 25px;
          position: relative;
        }
        
        .section-title::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 50px;
          height: 3px;
          background: linear-gradient(90deg, #4caf50, #81c784);
          border-radius: 2px;
        }
        
        .fade-in {
          animation: fadeIn 0.6s ease-out;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .stagger-animation {
          animation: slideUp 0.6s ease-out;
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .soil-info-card {
          background: linear-gradient(135deg, #fff8e1 0%, #ffecb3 100%);
          border: 1px solid #ffcc02;
          border-radius: 15px;
          padding: 20px;
          margin: 20px 0;
          position: relative;
          overflow: hidden;
        }
        
        .soil-info-card::before {
          content: '🌱';
          position: absolute;
          right: 20px;
          top: 20px;
          font-size: 30px;
          opacity: 0.3;
        }
        
        .floating-icon {
          position: absolute;
          color: rgba(255, 255, 255, 0.2);
          font-size: 100px;
          right: -20px;
          top: -20px;
          transform: rotate(15deg);
          pointer-events: none;
        }
        
        .select-wrapper {
          position: relative;
        }
        
        .select-wrapper::after {
          content: '🏛️';
          position: absolute;
          right: 20px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          font-size: 20px;
        }
        
        .water-select-wrapper::after {
          content: '💧';
        }
        
        .hero-title {
          font-size: 3rem;
          font-weight: 700;
          color: white;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
          margin-bottom: 20px;
        }
        
        .hero-subtitle {
          font-size: 1.2rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 0;
        }
        
        .water-level-badge {
          position: absolute;
          top: 15px;
          right: 15px;
          padding: 5px 10px;
          border-radius: 15px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .selection-progress {
          background: #f0f0f0;
          border-radius: 10px;
          height: 6px;
          margin: 20px 0;
          overflow: hidden;
        }
        
        .selection-progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #4caf50, #81c784);
          transition: width 0.3s ease;
        }
        
        @media (max-width: 768px) {
          .hero-title {
            font-size: 2rem;
          }
          
          .hero-subtitle {
            font-size: 1rem;
          }
          
          .main-card {
            margin-top: -50px;
          }
        }
      `}</style>

      {/* Hero Section */}
      <div className="hero-section">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h1 className="hero-title">🏛️ Karnataka Plant Finder</h1>
              <p className="hero-subtitle">
                Find the perfect medicinal plants for your district's soil and water conditions
              </p>
            </div>
          </div>
        </div>
        <div className="floating-icon">🌾</div>
      </div>

      {/* Main Content */}
      <div className="container" style={{ marginTop: '-80px', position: 'relative', zIndex: 10 }}>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="main-card p-4 p-md-5">
              
              {/* Progress Indicator */}
              <div className="selection-progress">
                <div 
                  className="selection-progress-bar" 
                  style={{ 
                    width: selectedDistrict ? (selectedWater ? '100%' : '50%') : '0%' 
                  }}
                ></div>
              </div>

              {/* District Selection */}
              <div className="mb-4">
                <h4 className="section-title">
                  <i className="fas fa-map-marker-alt me-2"></i>
                  Select Your District
                </h4>
                <div className="select-wrapper">
                  <select
                    className="form-select custom-select"
                    value={selectedDistrict}
                    onChange={(e) => {
                      setSelectedDistrict(e.target.value);
                      setSelectedWater("");
                    }}
                    aria-label="Select district"
                  >
                    <option value="">Choose your district in Karnataka...</option>
                    {districts.map((district) => (
                      <option key={district} value={district}>
                        {district}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Auto-detected Soil Type */}
              {soilType && (
                <div className="soil-info-card fade-in">
                  <div className="d-flex align-items-center">
                    <div className="me-3">
                      <i className="fas fa-seedling text-warning fs-4"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold text-warning mb-1">Soil Type Detected</h6>
                      <p className="mb-0 text-muted">
                        <strong>{soilType}</strong> - Ideal for various medicinal plants
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Water Level Selection */}
              {selectedDistrict && (
                <div className="mb-4 fade-in">
                  <h4 className="section-title">
                    <i className="fas fa-tint me-2"></i>
                    Water Availability
                  </h4>
                  <div className="select-wrapper water-select-wrapper">
                    <select
                      className="form-select custom-select"
                      value={selectedWater}
                      onChange={(e) => setSelectedWater(e.target.value)}
                      aria-label="Select water level"
                    >
                      <option value="">Choose water availability level...</option>
                      {waterLevels.map((level) => (
                        <option key={level} value={level}>
                          {getWaterLevelIcon(level)} {level.charAt(0).toUpperCase() + level.slice(1)} Water Level
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Plant Recommendations */}
              {plants.length > 0 && (
                <div className="fade-in">
                  <h4 className="section-title mt-5">
                    <i className="fas fa-leaf me-2"></i>
                    Recommended Plants for {selectedDistrict}
                  </h4>
                  
                  <div className="row">
                    {plants.map((plant, index) => (
                      <div key={plant} className="col-md-6 mb-3">
                        <div 
                          className="plant-card stagger-animation position-relative"
                          style={{ animationDelay: `${index * 0.1}s` }}
                        >
                          <div className={`water-level-badge bg-${getWaterLevelColor(selectedWater)} text-white`}>
                            {getWaterLevelIcon(selectedWater)} {selectedWater}
                          </div>
                          <div className="d-flex align-items-center">
                            <div className="plant-icon">
                              🌿
                            </div>
                            <div>
                              <h5 className="mb-1 text-success fw-bold">{plant}</h5>
                              <p className="mb-0 text-muted small">
                                Perfect for {soilType.toLowerCase()} soil
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Growing Tips */}
                  <div className="soil-info-card mt-4">
                    <div className="d-flex align-items-start">
                      <div className="me-3">
                        <i className="fas fa-lightbulb text-warning fs-4"></i>
                      </div>
                      <div>
                        <h6 className="fw-bold text-warning mb-2">Growing Tips</h6>
                        <p className="mb-0 small text-muted">
                          These plants are well-suited for {selectedDistrict}'s {soilType.toLowerCase()} soil and {selectedWater} water conditions. 
                          Consider local climate patterns and seasonal variations for optimal growth.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* No plants found message */}
              {selectedDistrict && selectedWater && plants.length === 0 && (
                <div className="text-center py-5 fade-in">
                  <i className="fas fa-search text-muted mb-3" style={{ fontSize: '48px' }}></i>
                  <h5 className="text-muted">No plants found for this combination</h5>
                  <p className="text-muted">
                    Try adjusting the water level or selecting a different district.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Info Cards */}
      <div className="container mt-5 mb-5">
        <div className="row">
          <div className="col-md-4 text-center mb-4">
            <div className="p-4">
              <i className="fas fa-map text-primary mb-3" style={{ fontSize: '48px' }}></i>
              <h5 className="text-primary">District-Specific</h5>
              <p className="text-muted">Tailored recommendations for Karnataka's unique regions</p>
            </div>
          </div>
          <div className="col-md-4 text-center mb-4">
            <div className="p-4">
              <i className="fas fa-seedling text-success mb-3" style={{ fontSize: '48px' }}></i>
              <h5 className="text-success">Soil Optimized</h5>
              <p className="text-muted">Plants matched to your local soil conditions</p>
            </div>
          </div>
          <div className="col-md-4 text-center mb-4">
            <div className="p-4">
              <i className="fas fa-tint text-info mb-3" style={{ fontSize: '48px' }}></i>
              <h5 className="text-info">Water Efficient</h5>
              <p className="text-muted">Recommendations based on water availability</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bootstrap Icons CDN */}
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" 
        rel="stylesheet" 
      />
    </>
  );
};

export default DistrictSelector;