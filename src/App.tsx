import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import HowItWorks from './pages/HowItWorks';
import Services from './pages/Services';
import WhyVerplex from './pages/WhyVerplex';
import About from './pages/About';
import Results from './pages/Results';
import Book from './pages/Book';
import Faq from './pages/Faq';
import Privacy from './pages/Privacy';
import AutomationSA from './pages/AutomationSA';
import NotFound from './pages/NotFound';

// Pages are imported directly (not lazily) so each one can be pre-rendered to HTML.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="services" element={<Services />} />
        <Route path="why-verplex" element={<WhyVerplex />} />
        <Route path="about" element={<About />} />
        <Route path="results" element={<Results />} />
        <Route path="book" element={<Book />} />
        <Route path="faq" element={<Faq />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="business-process-automation-south-africa" element={<AutomationSA />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
