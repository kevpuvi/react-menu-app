import Navbar from './components/navbar/navbar';
import Meny from './components/meny/meny';
import Kontakt from './components/kontakt/kontakt';
import Omoss from './components/omoss/omoss';
import Footer from './components/footer/footer';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Meny />} />
          <Route path="/hvor-finner-du-oss" element={<Kontakt />} />
          <Route path="/omoss" element={<Omoss />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
