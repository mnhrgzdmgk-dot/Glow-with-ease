import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Product from './pages/Product';
import { StoreProvider } from './StoreContext';
import './App.css';

function App() {
  return (
    <StoreProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/product/:id" element={<Product />} />
          </Routes>
        </Layout>
      </Router>
    </StoreProvider>
  );
}

export default App;
