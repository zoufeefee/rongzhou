import { HashRouter, Routes, Route } from 'react-router-dom';
import { I18nProvider } from './i18n';
import Layout from './components/Layout';
import Home from './pages/Home';
import Products from './pages/Products';
import PhasedArray from './pages/PhasedArray';
import AIBoard from './pages/AIBoard';
import IoT from './pages/IoT';
import Solutions from './pages/Solutions';
import About from './pages/About';
import Contact from './pages/Contact';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/en" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/en/about" element={<About />} />
      <Route path="/products" element={<Products />} />
      <Route path="/en/products" element={<Products />} />
      <Route path="/products/phased-array" element={<PhasedArray />} />
      <Route path="/en/products/phased-array" element={<PhasedArray />} />
      <Route path="/products/ai-board" element={<AIBoard />} />
      <Route path="/en/products/ai-board" element={<AIBoard />} />
      <Route path="/products/iot" element={<IoT />} />
      <Route path="/en/products/iot" element={<IoT />} />
      <Route path="/solutions" element={<Solutions />} />
      <Route path="/en/solutions" element={<Solutions />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/en/contact" element={<Contact />} />
    </Routes>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <HashRouter>
        <Layout>
          <AppRoutes />
        </Layout>
      </HashRouter>
    </I18nProvider>
  );
}
