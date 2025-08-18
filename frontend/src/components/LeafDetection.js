import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const LeafDetection = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const fileInputRef = useRef(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (result) {
      setTimeout(() => setShowResult(true), 300);
    }
  }, [result]);

  const handleImageChange = (file) => {
    if (file) {
      setSelectedImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null);
      setShowResult(false);
    }
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    handleImageChange(file);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      handleImageChange(file);
    }
  };

  const handleDetect = async () => {
    if (!selectedImage) {
      alert("Please upload an image first.");
      return;
    }

    setLoading(true);
    setResult(null);
    setShowResult(false);

    const formData = new FormData();
    formData.append('leafImage', selectedImage);

    try {
      const res = await axios.post('http://localhost:5000/api/detect', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const results = res.data.results;

      if (results && results.length > 0 && results[0].species) {
        const bestSpecies = results[0].species;

        const commonName =
          bestSpecies.commonNames && bestSpecies.commonNames.length > 0
            ? bestSpecies.commonNames[0]
            : 'No common name found';

        const scientificName = bestSpecies.scientificName;

        setResult({
          commonName,
          scientificName,
        });
      } else {
        alert('Failed to detect leaf. Try again.');
      }
    } catch (error) {
      alert('An error occurred while detecting the leaf.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setPreview(null);
    setResult(null);
    setShowResult(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <>
      <style jsx>{`
        .detection-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 2rem 0;
          position: relative;
        }

        .detection-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="75" cy="75" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="50" cy="10" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="10" cy="90" r="1" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>') repeat;
          opacity: 0.5;
          z-index: 1;
        }

        .main-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border-radius: 25px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.3);
          position: relative;
          z-index: 2;
          overflow: hidden;
        }

        .main-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 5px;
          background: linear-gradient(90deg, #28a745, #20c997, #17a2b8);
          z-index: 1;
        }

        .card-header {
          background: linear-gradient(135deg, #f8f9fa, #e9ecef);
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          padding: 2rem;
          text-align: center;
          position: relative;
          z-index: 2;
        }

        .page-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #28a745;
          margin-bottom: 0.5rem;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
        }

        .page-subtitle {
          color: #6c757d;
          font-size: 1.1rem;
          margin-bottom: 0;
        }

        .upload-section {
          padding: 2rem;
          text-align: center;
        }

        .upload-area {
          border: 3px dashed #28a745;
          border-radius: 20px;
          padding: 3rem 2rem;
          background: linear-gradient(135deg, #f8f9fa, #e8f5e8);
          transition: all 0.3s ease;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .upload-area:hover {
          border-color: #20c997;
          background: linear-gradient(135deg, #e8f5e8, #d4edda);
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(40, 167, 69, 0.2);
        }

        .upload-area.drag-active {
          border-color: #17a2b8;
          background: linear-gradient(135deg, #d1ecf1, #bee5eb);
          transform: scale(1.02);
        }

        .upload-icon {
          font-size: 4rem;
          color: #28a745;
          margin-bottom: 1rem;
          display: block;
          transition: all 0.3s ease;
        }

        .upload-area:hover .upload-icon {
          transform: scale(1.1);
          color: #20c997;
        }

        .upload-text {
          font-size: 1.2rem;
          color: #495057;
          margin-bottom: 1rem;
        }

        .upload-subtext {
          color: #6c757d;
          font-size: 0.9rem;
        }

        .file-input {
          display: none;
        }

        .image-preview {
          position: relative;
          display: inline-block;
          margin: 2rem 0;
        }

        .preview-image {
          max-height: 400px;
          max-width: 100%;
          border-radius: 15px;
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
          transition: all 0.3s ease;
        }

        .preview-image:hover {
          transform: scale(1.02);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
        }

        .clear-button {
          position: absolute;
          top: 10px;
          right: 10px;
          background: rgba(220, 53, 69, 0.9);
          color: white;
          border: none;
          border-radius: 50%;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(220, 53, 69, 0.3);
        }

        .clear-button:hover {
          background: rgba(220, 53, 69, 1);
          transform: scale(1.1);
        }

        .detect-button {
          background: linear-gradient(135deg, #28a745, #20c997);
          border: none;
          color: white;
          font-size: 1.2rem;
          font-weight: 600;
          padding: 1rem 3rem;
          border-radius: 50px;
          box-shadow: 0 10px 30px rgba(40, 167, 69, 0.4);
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 1px;
          position: relative;
          overflow: hidden;
          margin-top: 2rem;
        }

        .detect-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          transition: left 0.5s;
        }

        .detect-button:hover::before {
          left: 100%;
        }

        .detect-button:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(40, 167, 69, 0.6);
          background: linear-gradient(135deg, #34ce57, #2dd4a7);
        }

        .detect-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }

        .loading-spinner {
          display: inline-block;
          width: 20px;
          height: 20px;
          border: 2px solid #ffffff;
          border-radius: 50%;
          border-top-color: transparent;
          animation: spin 1s ease-in-out infinite;
          margin-right: 0.5rem;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .result-section {
          padding: 2rem;
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.5s ease;
        }

        .result-section.show {
          opacity: 1;
          transform: translateY(0);
        }

        .result-card {
          background: linear-gradient(135deg, #d4edda, #c3e6cb);
          border: 1px solid #c3e6cb;
          border-radius: 20px;
          padding: 2rem;
          box-shadow: 0 10px 30px rgba(40, 167, 69, 0.2);
          position: relative;
          overflow: hidden;
        }

        .result-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #28a745, #20c997);
        }

        .result-header {
          display: flex;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .result-icon {
          font-size: 2rem;
          margin-right: 1rem;
          color: #28a745;
        }

        .result-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #155724;
          margin: 0;
        }

        .result-item {
          background: rgba(255, 255, 255, 0.8);
          border-radius: 12px;
          padding: 1rem;
          margin-bottom: 1rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        .result-item:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
        }

        .result-label {
          font-weight: 600;
          color: #495057;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 0.5rem;
        }

        .result-value {
          font-size: 1.1rem;
          color: #155724;
          font-weight: 500;
        }

        .more-info-button {
          background: linear-gradient(135deg, #17a2b8, #20c997);
          border: none;
          color: white;
          font-size: 1rem;
          font-weight: 600;
          padding: 0.8rem 2rem;
          border-radius: 50px;
          box-shadow: 0 8px 20px rgba(23, 162, 184, 0.4);
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-top: 1rem;
        }

        .more-info-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 30px rgba(23, 162, 184, 0.6);
          background: linear-gradient(135deg, #138496, #17a2b8);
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

        @media (max-width: 768px) {
          .page-title {
            font-size: 2rem;
          }
          
          .upload-area {
            padding: 2rem 1rem;
          }
          
          .detect-button {
            font-size: 1rem;
            padding: 0.8rem 2rem;
          }
        }
      `}</style>

      <div className="detection-container">
        <div className="container">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb breadcrumb-custom">
              <li className="breadcrumb-item">
                <Link to="/">Home</Link>
              </li>
              <li className="breadcrumb-item active">Leaf Detection</li>
            </ol>
          </nav>

          {/* Main Card */}
          <div className="main-card">
            {/* Header */}
            <div className="card-header">
              <h1 className="page-title">🌿 Leaf Detection Tool</h1>
              <p className="page-subtitle">Upload a leaf image to identify the plant species</p>
            </div>

            <div className="row">
              {/* Upload Section */}
              <div className="col-lg-6">
                <div className="upload-section">
                  {!preview ? (
                    <div
                      className={`upload-area ${dragActive ? 'drag-active' : ''}`}
                      onClick={() => fileInputRef.current?.click()}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                    >
                      <span className="upload-icon">📁</span>
                      <div className="upload-text">
                        {dragActive ? 'Drop your leaf image here' : 'Click to upload or drag & drop'}
                      </div>
                      <div className="upload-subtext">
                        Supports JPG, PNG, WebP (Max 10MB)
                      </div>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileInputChange}
                        className="file-input"
                      />
                    </div>
                  ) : (
                    <div className="image-preview">
                      <img
                        src={preview}
                        alt="Leaf Preview"
                        className="preview-image"
                      />
                      <button className="clear-button" onClick={clearImage}>
                        
                      </button>
                    </div>
                  )}

                  {preview && (
                    <button
                      className="detect-button"
                      onClick={handleDetect}
                      disabled={loading}
                    >
                      {loading && <div className="loading-spinner" />}
                      {loading ? 'Analyzing...' : '🔍 Detect Plant'}
                    </button>
                  )}
                </div>
              </div>

              {/* Result Section */}
              <div className="col-lg-6">
                {result && (
                  <div className={`result-section ${showResult ? 'show' : ''}`}>
                    <div className="result-card">
                      <div className="result-header">
                        <span className="result-icon">✅</span>
                        <h3 className="result-title">Detection Complete!</h3>
                      </div>

                      <div className="result-item">
                        <div className="result-label">Common Name</div>
                        <div className="result-value">{result.commonName}</div>
                      </div>

                      <div className="result-item">
                        <div className="result-label">Scientific Name</div>
                        <div className="result-value">
                          <em>{result.scientificName}</em>
                        </div>
                      </div>

                      <div className="text-center">
                        <button
                          className="more-info-button"
                          onClick={() => navigate('/more-info', { state: { plantData: result } })}
                        >
                          📚 Learn More
                        </button>
                      </div>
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

export default LeafDetection;