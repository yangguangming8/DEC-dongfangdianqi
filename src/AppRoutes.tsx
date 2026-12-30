import { useEffect } from 'react';
import { Routes, Route, Navigate, useParams, Outlet, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Placeholders for Pages
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Gallery from './pages/Gallery';
import Cases from './pages/Cases';
import Contact from './pages/Contact';
import VideoNews from './pages/news/VideoNews';
import IndustryNews from './pages/news/IndustryNews';
import IndustryNewsDetail from './pages/news/IndustryNewsDetail';

const SUPPORTED_LANGS = ['en', 'es', 'ru', 'ar', 'fr', 'pt', 'tr', 'vi', 'id', 'ur', 'de'];
const RTL_LANGS = ['ar', 'ur'];

function LanguageWrapper() {
  const { lang } = useParams();
  const { i18n } = useTranslation();
  const navigate = useNavigate();

  useEffect(() => {
    if (lang && SUPPORTED_LANGS.includes(lang)) {
      i18n.changeLanguage(lang);
      if (typeof document !== 'undefined') {
        document.documentElement.lang = lang;
        document.documentElement.dir = RTL_LANGS.includes(lang) ? 'rtl' : 'ltr';
      }
    } else {
      navigate('/en', { replace: true });
    }
  }, [lang, i18n, navigate]);

  if (!lang || !SUPPORTED_LANGS.includes(lang)) {
    return null;
  }

  return <Outlet />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/en" replace />} />
      <Route path="/:lang" element={<LanguageWrapper />}>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="products" element={<Products />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="cases" element={<Cases />} />
          <Route path="news" element={<IndustryNews />} />
          <Route path="news/video" element={<Navigate to="../news" replace />} />
          <Route path="news/industry" element={<Navigate to="../news" replace />} />
          <Route path="news/industry/:id" element={<IndustryNewsDetail />} />
          <Route path="news/:sector" element={<IndustryNews />} />
          <Route path="news/:sector/:slug" element={<IndustryNewsDetail />} />
          <Route path="contact" element={<Contact />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/en" replace />} />
    </Routes>
  );
}
