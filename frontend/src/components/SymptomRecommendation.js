import React, { useState } from "react";

// Mock data for demonstration
const symptomsToPlants = {
  "cough": ["tulsi", "ginger", "peppermint", "amla", "vasa", "licorice"],
  "fever": ["amruthaballi", "neem", "tulsi", "giloy", "chirayata", "kalmegh"],
  "skin allergy": ["aloe vera", "neem", "turmeric", "castor", "basil", "coriander", "bakuchi"],
  "diabetes": ["insulin plant", "neem", "amla", "bitter gourd", "fenugreek", "jamun", "curry leaves"],
  "headache": ["eucalyptus", "mint", "basil", "clove", "camphor", "jatamansi"],
  "cold": ["tulsi", "ginger", "peppermint", "black pepper", "cinnamon", "long pepper"],
  "constipation": ["guava", "amla", "castor", "senna", "isabgol", "haritaki"],
  "acidity": ["ajwain", "mint", "amla", "fennel", "coriander", "lemon balm"],
  "vomiting": ["ginger", "clove", "cardamom", "lemon grass"],
  "indigestion": ["mint", "ajwain", "fennel", "ginger", "jeera"],
  "asthma": ["tulsi", "ginger", "black pepper", "long pepper", "vasaka"],
  "joint pain": ["turmeric", "castor", "neem", "ginger", "nirgundi", "dashmool"],
  "wounds": ["aloe vera", "turmeric", "neem", "banyan bark"],
  "burns": ["aloe vera", "sandalwood", "turmeric", "coconut oil"],
  "hair fall": ["bhringraj", "amla", "neem", "aloe vera", "hibiscus leaves"],
  "dandruff": ["neem", "aloe vera", "lemon", "fenugreek", "reetha"],
  "eye infection": ["triphala", "rose", "neem", "bhringraj"],
  "toothache": ["clove", "guava", "neem", "babool"],
  "menstrual pain": ["ginger", "fennel", "cinnamon", "aloe vera", "shatavari"],
  "stress": ["ashwagandha", "brahmi", "tulsi", "mint", "jatamansi"],
  "anxiety": ["brahmi", "ashwagandha", "lavender", "vacha"],
  "high blood pressure": ["garlic", "basil", "hibiscus", "arjuna bark"],
  "liver disorder": ["kutki", "bhumyamalaki", "amla", "kalmegh"],
  "kidney stones": ["banana stem", "punarnava", "horse gram", "gokshura"],
  "urinary tract infection": ["cranberry", "neem", "punarnava"],
  "piles": ["arshoghni vati", "haritaki", "triphalā"],
  "low immunity": ["giloy", "tulsi", "amla", "ashwagandha", "shilajit"],
  "obesity": ["guggul", "triphala", "green tea", "garcinia"],
  "thyroid imbalance": ["ashwagandha", "guggul", "bladderwrack"],
  "acne": ["neem", "turmeric", "aloe vera", "sandalwood"],
  "ulcers": ["licorice", "amla", "triphala", "turmeric"]
};

// export default symptomsToPlants;

const SymptomRecommendation = () => {
  const [selectedSymptom, setSelectedSymptom] = useState("");
  const [recommendedPlants, setRecommendedPlants] = useState([]);

  const handleSymptomChange = (e) => {
    const value = e.target.value;
    setSelectedSymptom(value);
    setRecommendedPlants(symptomsToPlants[value] || []);
  };

  return (
    <>
      {/* Custom CSS */}
      <style jsx>{`
        .hero-section {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="75" cy="75" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="50" cy="10" r="0.5" fill="rgba(255,255,255,0.1)"/><circle cx="10" cy="60" r="0.5" fill="rgba(255,255,255,0.1)"/><circle cx="90" cy="30" r="0.5" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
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
        
        .disclaimer-card {
          background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
          border: 1px solid #ffcc02;
          border-radius: 15px;
          padding: 20px;
          margin-top: 30px;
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
          content: '🌿';
          position: absolute;
          right: 20px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          font-size: 20px;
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
              <h1 className="hero-title">🌿 Natural Healing</h1>
              <p className="hero-subtitle">
                Discover traditional medicinal plants for your symptoms
              </p>
            </div>
          </div>
        </div>
        <div className="floating-icon">🍃</div>
      </div>

      {/* Main Content */}
      <div className="container" style={{ marginTop: '-80px', position: 'relative', zIndex: 10 }}>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="main-card p-4 p-md-5">
              
              {/* Symptom Selection */}
              <div className="mb-4">
                <h4 className="section-title">
                  <i className="fas fa-search me-2"></i>
                  Select Your Symptom
                </h4>
                <div className="select-wrapper">
                  <select 
                    className="form-select custom-select" 
                    value={selectedSymptom} 
                    onChange={handleSymptomChange}
                    aria-label="Select symptom"
                  >
                    <option value="">Choose a symptom to get started...</option>
                    {Object.keys(symptomsToPlants).map((symptom) => (
                      <option key={symptom} value={symptom}>
                        {symptom.charAt(0).toUpperCase() + symptom.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Results Section */}
              {recommendedPlants.length > 0 && (
                <div className="fade-in">
                  <h4 className="section-title mt-5">
                    <i className="fas fa-leaf me-2"></i>
                    Recommended Plants for {selectedSymptom.charAt(0).toUpperCase() + selectedSymptom.slice(1)}
                  </h4>
                  
                  <div className="row">
                    {recommendedPlants.map((plant, index) => (
                      <div key={plant} className="col-md-6 mb-3">
                        <div 
                          className="plant-card stagger-animation"
                          style={{ animationDelay: `${index * 0.1}s` }}
                        >
                          <div className="d-flex align-items-center">
                            <div className="plant-icon">
                              🌱
                            </div>
                            <div>
                              <h5 className="mb-1 text-success fw-bold">{plant}</h5>
                              <p className="mb-0 text-muted small">Traditional herbal remedy</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Disclaimer */}
                  <div className="disclaimer-card">
                    <div className="d-flex align-items-start">
                      <div className="me-3">
                        <i className="fas fa-exclamation-triangle text-warning fs-4"></i>
                      </div>
                      <div>
                        <h6 className="fw-bold text-warning mb-2">Important Medical Disclaimer</h6>
                        <p className="mb-0 small text-muted">
                          This information is for educational purposes only and should not replace professional medical advice. 
                          Always consult with a healthcare provider before using any herbal remedies, especially if you have 
                          existing medical conditions or are taking medications.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Empty State */}
              {selectedSymptom && recommendedPlants.length === 0 && (
                <div className="text-center py-5 fade-in">
                  <i className="fas fa-search text-muted mb-3" style={{ fontSize: '48px' }}></i>
                  <h5 className="text-muted">No plants found for "{selectedSymptom}"</h5>
                  <p className="text-muted">Try selecting a different symptom from the dropdown above.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mt-5 mb-5">
        <div className="row">
          <div className="col-md-4 text-center mb-4">
            <div className="p-4">
              <i className="fas fa-leaf text-success mb-3" style={{ fontSize: '48px' }}></i>
              <h5 className="text-success">Natural & Safe</h5>
              <p className="text-muted">Traditional remedies used for centuries</p>
            </div>
          </div>
          <div className="col-md-4 text-center mb-4">
            <div className="p-4">
              <i className="fas fa-search text-primary mb-3" style={{ fontSize: '48px' }}></i>
              <h5 className="text-primary">Easy to Find</h5>
              <p className="text-muted">Simple symptom-based search system</p>
            </div>
          </div>
          <div className="col-md-4 text-center mb-4">
            <div className="p-4">
              <i className="fas fa-heart text-danger mb-3" style={{ fontSize: '48px' }}></i>
              <h5 className="text-danger">Holistic Healing</h5>
              <p className="text-muted">Support your body's natural healing</p>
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

export default SymptomRecommendation;