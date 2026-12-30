import { BrowserRouter } from 'react-router-dom';
import './i18n';
import AppRoutes from './AppRoutes';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AppRoutes />
    </BrowserRouter>
  );
}
