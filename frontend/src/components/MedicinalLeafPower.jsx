import React from 'react';
import { Link } from 'react-router-dom';

const MedicinalLeafPower = () => {
  return (
    <>
      {/* Navbar */}
      {/* <nav className="navbar navbar-expand-lg navbar-dark bg-success">
        <div className="container">
          <Link className="navbar-brand" to="/">🌿 Leaf Medicine Power</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About Us</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link active" to="/leaf-power">Medicinal Leaf Power</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav> */}

      {/* Content */}
      <div className="container mt-5 text-light">
        <div className="p-4 rounded shadow-lg" style={{ backgroundColor: '#212529' }}>
          <h2 className="text-success mb-4">🌿 Medicinal Leaf Power</h2>

          <p>Nature has always been our greatest healer, and leaves are one of its most powerful tools. The "Medicinal Leaf Power" section is dedicated to showcasing the significance of medicinal plants, the time-tested wisdom of Ayurveda, and the incredible healing properties of herbal medicine.</p>

          <h4 className="text-info mt-4">🌿 Why Are Leaves Important?</h4>
          <ul>
            <li>Leaves are the primary source of many herbal medicines, containing potent natural compounds.</li>
            <li>They are rich in antioxidants, alkaloids, essential oils, and other bioactive substances.</li>
            <li>Used traditionally for wound healing, digestion, immunity boosting, detoxification, and more.</li>
            <li>Eco-friendly and leave no harmful residues.</li>
          </ul>

          <h4 className="text-info mt-4">🧘‍♀️ Why Choose Ayurveda?</h4>
          <ul>
            <li>Ayurveda emphasizes balance between mind, body, and spirit.</li>
            <li>Works holistically to address root causes of illness with minimal side effects.</li>
            <li>Promotes wellness and long-term health.</li>
            <li>Globally recognized for preventive and chronic care.</li>
          </ul>

          <h4 className="text-info mt-4">🌱 Importance of Leaf-Based Medicine</h4>
          <ul>
            <li>Medicinal leaves like Tulsi, Neem, Peppermint, Brahmi, and Curry leaves offer proven health benefits.</li>
            <li>Used for fighting infections, reducing inflammation, controlling blood sugar, and more.</li>
            <li>Easy to prepare as teas, powders, pastes, or fresh extracts.</li>
          </ul>

          <h4 className="text-info mt-4">🌍 A Step Toward Natural Healing</h4>
          <p>In a world full of synthetic chemicals and fast-paced living, reconnecting with nature’s remedies is a powerful step toward wellness. With this platform, we aim to raise awareness about the treasures hidden in our forests and gardens, and make the knowledge of medicinal leaves accessible to everyone.</p>

          <blockquote className="blockquote text-success mt-4">
            <p>“Let food be thy medicine, and medicine be thy food.” – Hippocrates</p>
          </blockquote>
        </div>
      </div>
    </>
  );
};

export default MedicinalLeafPower;
