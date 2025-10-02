import { Routes, Route } from 'react-router-dom';
import Layout from "./Components/Layout";
import Accueil from "./pages/Accueil";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import MentionsLegales from './pages/MentionsLegales';
import Contact from './pages/Contact'


function App() {
  return (
    <>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Accueil />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/mentionsLegales" element={<MentionsLegales />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
        </Routes>  
    </>
  );
}

export default App