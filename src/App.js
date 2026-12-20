import './App.css';
import Home from './Home';
import { BrowserRouter, Route } from 'react-router-dom';
import { Routes } from 'react-router-dom';
import About from './About';
import Services from './Services';
import Features from './Features';
import Contact from './Contact';
import Header from './Header';
import Footer from './Footer';
function App() {
  return (

    <BrowserRouter>
      <Header />
      <Routes>
        <Route index element={<Home />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/features" element={<Features />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>


  );
}
export default App;
