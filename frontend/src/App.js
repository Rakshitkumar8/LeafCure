import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import LeafDetection from './components/LeafDetection';
import MoreInfo from './components/MoreInfo';
import AboutUs from './components/AboutUs';
import MedicinalLeafPower from './components/MedicinalLeafPower';
import SymptomRecommendation from './components/SymptomRecommendation';
import Footer from './components/Footer';
import Navbar from './components/Navbar'; // ✅ Import Navbar
import DistrictSelector from './components/DistrictSelector';

function App() {
  return (
    <Router>
      {/* ✅ Show Navbar always */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/leaf-detection" element={<LeafDetection />} />
        <Route path="/more-info" element={<MoreInfo />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/leaf-power" element={<MedicinalLeafPower />} />
        <Route path="/symptom-recommendation" element={<SymptomRecommendation />} />
        <Route path="/district-maps" element={<DistrictSelector />} />
      </Routes>

      {/* ✅ Show Footer always */}
      <Footer />
    </Router>
  );
}

export default App;
