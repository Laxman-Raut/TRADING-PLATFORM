import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Homepage from './landing_page/home/Homepage.jsx';
import Signup from './landing_page/signup/signup.jsx';
import About from './landing_page/about/About.jsx';
import Pricing from './landing_page/pricing/Pricing.jsx';
import Support from './landing_page/support/support.jsx';
import NotFound from "./landing_page/NotFound.jsx";

import Navbar from './navbar.jsx';
import Footer from './footer.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Navbar />

    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<About />} />
      <Route path="/pricing" element={<Pricing />} />
      <Route path="/support" element={<Support />} />
      <Route path="*" element={<NotFound />} />
    </Routes>

    <Footer />
  </BrowserRouter>
);