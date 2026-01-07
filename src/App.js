import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Academics from './pages/Academics';
import Placement from './pages/Placement';
import About from './pages/About';
import Admission from './pages/Admission';

function App() {
  return (
    <div className='container'>
      <BrowserRouter> 
        {/* Navbar */}
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/admission">Admission</Link>
          <Link to="/academics">Academics</Link>
          <Link to="/placement">Placement</Link>
        </nav>

        {/* Main Routes */}
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/admission' element={<Admission />} />
          <Route path='/academics' element={<Academics />} />
          <Route path='/placement' element={<Placement />} />
        </Routes>
      </BrowserRouter>
      <button className="btn btn-primary">Bootstrap Button</button>
    </div>
  );
}

export default App;
