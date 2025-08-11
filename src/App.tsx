import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import About from './pages/About';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import ResidentialPropertiesPage from './pages/ResidentialProperties';
import CommercialSpacesPage from './pages/CommercialSpaces';
import LandDevelopmentSalesPage from './pages/LandDevelopmentAndSales';
import InvestmentConsultingPage from './pages/InvestmentConsulting';
import LegalServicesPage from './pages/LegalServices';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:id" element={<ProjectDetails />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path='privacy' element={<PrivacyPolicy />} />
            <Route path='services/residential' element={<ResidentialPropertiesPage />} />
            <Route path='services/commercial' element={<CommercialSpacesPage />} />
            <Route path='services/land' element={<LandDevelopmentSalesPage />} />
            <Route path='services/investment' element={<InvestmentConsultingPage />} />
            <Route path='services/legal' element={<LegalServicesPage/>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;